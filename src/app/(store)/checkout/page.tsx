'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Icon, Button, Input } from '@/components/ui';
import { formatPrice, cn } from '@/lib/utils';

// Use server cart when available, otherwise fallback to local cart
import { useCart as useServerCart } from '@/lib/hooks/use-cart';
import { useCart as useLocalCart } from '@/contexts/cart-context';
import apiClient from '@/lib/api/client';

type CheckoutStep = 'contact' | 'shipping' | 'payment';

export default function CheckoutPage() {
  const serverCartQuery = useServerCart();
  const localCart = useLocalCart();

  const isUsingServer = !!serverCartQuery.data && !serverCartQuery.isError;

  const cart = isUsingServer ? serverCartQuery.data!.cart : {
    items: localCart.items.map(i => ({ name: i.product.name, variant: i.variant?.name, price: i.product.price, quantity: i.quantity })),
    subtotal: localCart.subtotal,
    total: localCart.subtotal,
  } as any;

  const [currentStep, setCurrentStep] = useState<CheckoutStep>('contact');
  const [isProcessing, setIsProcessing] = useState(false);

  // Form states
  const [formData, setFormData] = useState({
    // Contact
    email: '',
    phone: '',
    // Shipping
    firstName: '',
    lastName: '',
    cpf: '',
    zipCode: '',
    street: '',
    number: '',
    complement: '',
    neighborhood: '',
    city: '',
    state: '',
    // Payment
    paymentMethod: 'pix', // pix, card
    cardNumber: '',
    cardName: '',
    cardExpiry: '',
    cardCvv: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validateStep = (step: CheckoutStep): boolean => {
    const newErrors: Record<string, string> = {};

    if (step === 'contact') {
      if (!formData.email) newErrors.email = 'E-mail é obrigatório';
      if (!formData.phone) newErrors.phone = 'Telefone é obrigatório';
    }

    if (step === 'shipping') {
      if (!formData.firstName) newErrors.firstName = 'Nome é obrigatório';
      if (!formData.lastName) newErrors.lastName = 'Sobrenome é obrigatório';
      if (!formData.cpf) newErrors.cpf = 'CPF é obrigatório';
      if (!formData.zipCode) newErrors.zipCode = 'CEP é obrigatório';
      if (!formData.street) newErrors.street = 'Rua é obrigatória';
      if (!formData.number) newErrors.number = 'Número é obrigatório';
      if (!formData.neighborhood)
        newErrors.neighborhood = 'Bairro é obrigatório';
      if (!formData.city) newErrors.city = 'Cidade é obrigatória';
      if (!formData.state) newErrors.state = 'Estado é obrigatório';
    }

    if (step === 'payment' && formData.paymentMethod === 'card') {
      if (!formData.cardNumber)
        newErrors.cardNumber = 'Número do cartão é obrigatório';
      if (!formData.cardName) newErrors.cardName = 'Nome no cartão é obrigatório';
      if (!formData.cardExpiry)
        newErrors.cardExpiry = 'Validade é obrigatória';
      if (!formData.cardCvv) newErrors.cardCvv = 'CVV é obrigatório';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const nextStep = () => {
    if (currentStep === 'contact' && validateStep('contact')) {
      setCurrentStep('shipping');
    } else if (currentStep === 'shipping' && validateStep('shipping')) {
      setCurrentStep('payment');
    }
  };

  const prevStep = () => {
    if (currentStep === 'shipping') setCurrentStep('contact');
    if (currentStep === 'payment') setCurrentStep('shipping');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateStep('payment')) return;

    setIsProcessing(true);

    // If server cart is available, try to call real checkout endpoint
    if (isUsingServer) {
      try {
        const body: any = {
          paymentMethod: formData.paymentMethod,
          shippingCost: 0,
        };

        // Server expects addressId (if user has saved addresses); otherwise API will
        // respond with an error which we surface to the user.
        if ((formData as any).addressId) body.addressId = (formData as any).addressId;

        const res = await fetch('/api/checkout', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(body),
          credentials: 'same-origin',
        });

        const data = await res.json();
        if (!res.ok) {
          throw new Error(data?.error || 'Erro ao criar pedido');
        }

        // Success — redirect to success page (server created order)
        setIsProcessing(false);
        window.location.href = '/checkout/sucesso';
        return;
      } catch (err: any) {
        setIsProcessing(false);
        // If unauthenticated, inform user to login
        const msg = err?.message || 'Erro ao processar pedido';
        alert(msg === 'unauthenticated' || /autenticad/i.test(msg) ? 'Faça login para finalizar a compra.' : msg);
        return;
      }
    }

    // Fallback: simulate payment (local cart)
    // keep previous behavior for guests
    await new Promise((resolve) => setTimeout(resolve, 1200));
    setIsProcessing(false);
    window.location.href = '/checkout/sucesso';
  };

  const steps = [
    { id: 'contact', label: 'Contato', number: 1 },
    { id: 'shipping', label: 'Entrega', number: 2 },
    { id: 'payment', label: 'Pagamento', number: 3 },
  ];

  return (
    <div className="pt-20 min-h-screen bg-background">
      <div className="container-luxury py-8 md:py-12">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <Link href="/" className="font-display text-2xl tracking-[0.3em] uppercase text-gold-gradient">
            Mafira
          </Link>
          <Link href="/carrinho" className="text-sm text-foreground-muted hover:text-gold transition-colors">
            Voltar ao carrinho
          </Link>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Checkout Form */}
          <div>
            {/* Progress Steps */}
            <div className="flex items-center gap-4 mb-12">
              {steps.map((step, index) => (
                <div key={step.id} className="flex items-center">
                  <div
                    className={cn(
                      'flex items-center justify-center w-8 h-8 rounded-full text-sm transition-colors',
                      currentStep === step.id
                        ? 'bg-gold text-background'
                        : steps.findIndex((s) => s.id === currentStep) > index
                        ? 'bg-success text-background'
                        : 'bg-background-tertiary text-foreground-muted'
                    )}
                  >
                    {steps.findIndex((s) => s.id === currentStep) > index ? (
                      <Icon name="check" size="sm" />
                    ) : (
                      step.number
                    )}
                  </div>
                  <span
                    className={cn(
                      'ml-2 text-sm hidden sm:block',
                      currentStep === step.id
                        ? 'text-gold'
                        : 'text-foreground-muted'
                    )}
                  >
                    {step.label}
                  </span>
                  {index < steps.length - 1 && (
                    <div className="w-8 sm:w-16 h-px bg-border mx-4" />
                  )}
                </div>
              ))}
            </div>

            <form onSubmit={handleSubmit}>
              {/* Contact Step */}
              {currentStep === 'contact' && (
                <div className="animate-fade-in">
                  <h2 className="font-display text-3xl tracking-wide mb-8">
                    Informações de contato
                  </h2>
                  <div className="space-y-6">
                    <Input
                      label="E-mail"
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="seu@email.com"
                      error={errors.email}
                    />
                    <Input
                      label="Telefone"
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="(11) 99999-9999"
                      error={errors.phone}
                    />
                    <p className="text-sm text-foreground-subtle">
                      Usaremos seu e-mail para enviar atualizações sobre seu pedido.
                    </p>
                  </div>
                </div>
              )}

              {/* Shipping Step */}
              {currentStep === 'shipping' && (
                <div className="animate-fade-in">
                  <h2 className="font-display text-3xl tracking-wide mb-8">
                    Endereço de entrega
                  </h2>
                  <div className="space-y-6">
                    <div className="grid grid-cols-2 gap-4">
                      <Input
                        label="Nome"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleChange}
                        error={errors.firstName}
                      />
                      <Input
                        label="Sobrenome"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleChange}
                        error={errors.lastName}
                      />
                    </div>
                    <Input
                      label="CPF"
                      name="cpf"
                      value={formData.cpf}
                      onChange={handleChange}
                      placeholder="000.000.000-00"
                      error={errors.cpf}
                    />
                    <Input
                      label="CEP"
                      name="zipCode"
                      value={formData.zipCode}
                      onChange={handleChange}
                      placeholder="00000-000"
                      error={errors.zipCode}
                      hint="Digite seu CEP para calcular o frete"
                    />
                    <Input
                      label="Rua"
                      name="street"
                      value={formData.street}
                      onChange={handleChange}
                      error={errors.street}
                    />
                    <div className="grid grid-cols-3 gap-4">
                      <Input
                        label="Número"
                        name="number"
                        value={formData.number}
                        onChange={handleChange}
                        error={errors.number}
                      />
                      <div className="col-span-2">
                        <Input
                          label="Complemento"
                          name="complement"
                          value={formData.complement}
                          onChange={handleChange}
                          placeholder="Apto, bloco, etc."
                        />
                      </div>
                    </div>
                    <Input
                      label="Bairro"
                      name="neighborhood"
                      value={formData.neighborhood}
                      onChange={handleChange}
                      error={errors.neighborhood}
                    />
                    <div className="grid grid-cols-3 gap-4">
                      <div className="col-span-2">
                        <Input
                          label="Cidade"
                          name="city"
                          value={formData.city}
                          onChange={handleChange}
                          error={errors.city}
                        />
                      </div>
                      <Input
                        label="Estado"
                        name="state"
                        value={formData.state}
                        onChange={handleChange}
                        placeholder="SP"
                        error={errors.state}
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Payment Step */}
              {currentStep === 'payment' && (
                <div className="animate-fade-in">
                  <h2 className="font-display text-3xl tracking-wide mb-8">
                    Pagamento
                  </h2>

                  {/* Payment Method Selection */}
                  <div className="space-y-4 mb-8">
                    <button
                      type="button"
                      onClick={() =>
                        setFormData((prev) => ({ ...prev, paymentMethod: 'pix' }))
                      }
                      className={cn(
                        'w-full p-4 border text-left transition-colors flex items-center gap-4',
                        formData.paymentMethod === 'pix'
                          ? 'border-gold'
                          : 'border-border hover:border-foreground-muted'
                      )}
                    >
                      <div
                        className={cn(
                          'w-5 h-5 rounded-full border-2 flex items-center justify-center',
                          formData.paymentMethod === 'pix'
                            ? 'border-gold'
                            : 'border-border'
                        )}
                      >
                        {formData.paymentMethod === 'pix' && (
                          <div className="w-2.5 h-2.5 rounded-full bg-gold" />
                        )}
                      </div>
                      <div>
                        <p className="font-medium">PIX</p>
                        <p className="text-sm text-foreground-muted">
                          Aprovação instantânea
                        </p>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        setFormData((prev) => ({ ...prev, paymentMethod: 'card' }))
                      }
                      className={cn(
                        'w-full p-4 border text-left transition-colors flex items-center gap-4',
                        formData.paymentMethod === 'card'
                          ? 'border-gold'
                          : 'border-border hover:border-foreground-muted'
                      )}
                    >
                      <div
                        className={cn(
                          'w-5 h-5 rounded-full border-2 flex items-center justify-center',
                          formData.paymentMethod === 'card'
                            ? 'border-gold'
                            : 'border-border'
                        )}
                      >
                        {formData.paymentMethod === 'card' && (
                          <div className="w-2.5 h-2.5 rounded-full bg-gold" />
                        )}
                      </div>
                      <div>
                        <p className="font-medium">Cartão de Crédito</p>
                        <p className="text-sm text-foreground-muted">
                          Parcele em até 3x sem juros
                        </p>
                      </div>
                    </button>
                  </div>

                  {/* Card Form */}
                  {formData.paymentMethod === 'card' && (
                    <div className="space-y-6 animate-fade-in">
                      <Input
                        label="Número do Cartão"
                        name="cardNumber"
                        value={formData.cardNumber}
                        onChange={handleChange}
                        placeholder="0000 0000 0000 0000"
                        error={errors.cardNumber}
                      />
                      <Input
                        label="Nome no Cartão"
                        name="cardName"
                        value={formData.cardName}
                        onChange={handleChange}
                        placeholder="Como está no cartão"
                        error={errors.cardName}
                      />
                      <div className="grid grid-cols-2 gap-4">
                        <Input
                          label="Validade"
                          name="cardExpiry"
                          value={formData.cardExpiry}
                          onChange={handleChange}
                          placeholder="MM/AA"
                          error={errors.cardExpiry}
                        />
                        <Input
                          label="CVV"
                          name="cardCvv"
                          value={formData.cardCvv}
                          onChange={handleChange}
                          placeholder="123"
                          error={errors.cardCvv}
                        />
                      </div>
                    </div>
                  )}

                  {/* PIX Info */}
                  {formData.paymentMethod === 'pix' && (
                    <div className="p-6 bg-background-secondary border border-border animate-fade-in">
                      <p className="text-foreground-muted">
                        Após confirmar o pedido, você receberá um QR Code para
                        pagamento via PIX. O pagamento é processado
                        instantaneamente.
                      </p>
                    </div>
                  )}
                </div>
              )}

              {/* Navigation Buttons */}
              <div className="flex gap-4 mt-12">
                {currentStep !== 'contact' && (
                  <Button
                    type="button"
                    variant="secondary"
                    size="lg"
                    onClick={prevStep}
                  >
                    Voltar
                  </Button>
                )}

                {currentStep !== 'payment' ? (
                  <Button
                    type="button"
                    variant="primary"
                    size="lg"
                    fullWidth
                    onClick={nextStep}
                  >
                    Continuar
                  </Button>
                ) : (
                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    fullWidth
                    loading={isProcessing}
                  >
                    {formData.paymentMethod === 'pix'
                      ? 'Gerar PIX'
                      : `Pagar ${formatPrice(cart.total ?? cart.subtotal)}`}
                  </Button>
                )}
              </div>
            </form>
          </div>

          {/* Order Summary */}
          <div className="lg:pl-8 lg:border-l border-border">
            <div className="sticky top-24">
              <h3 className="font-display text-2xl tracking-wide mb-8">
                Seu pedido
              </h3>

              {/* Items */}
              <div className="space-y-4 mb-8">
                {cart.items.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-4 pb-4 border-b border-border"
                  >
                    <div className="w-16 h-16 bg-background-secondary flex-shrink-0">
                      <div className="w-full h-full bg-gradient-to-br from-background-secondary to-background-tertiary flex items-center justify-center">
                        <span className="text-foreground-subtle text-xs">
                          Img
                        </span>
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium truncate">{item.name || item.product?.name}</p>
                      {item.variant && (
                        <p className="text-sm text-foreground-muted">
                          {item.variant}
                        </p>
                      )}
                      <p className="text-sm text-foreground-muted">
                        Qtd: {item.quantity}
                      </p>
                    </div>
                    <p className="font-medium">{formatPrice(item.price || item.product?.price)}</p>
                  </div>
                ))}
              </div>

              {/* Totals */}
              <div className="space-y-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-foreground-muted">Subtotal</span>
                  <span>{formatPrice(cart.subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-foreground-muted">Frete</span>
                  <span className="text-success">Grátis</span>
                </div>
                <div className="pt-4 border-t border-border flex justify-between text-lg">
                  <span>Total</span>
                  <span className="font-medium text-gold">
                    {formatPrice(cart.total ?? cart.subtotal)}
                  </span>
                </div>
              </div>

              {/* Security */}
              <div className="mt-8 pt-8 border-t border-border">
                <div className="flex items-center gap-2 text-sm text-foreground-subtle">
                  <Icon name="shield" size="sm" className="text-gold" />
                  Pagamento 100% seguro
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
