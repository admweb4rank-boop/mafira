import Link from 'next/link';
import { Icon, Button } from '@/components/ui';

export default function CheckoutSuccessPage() {
  const orderNumber = 'MAF-' + Math.random().toString(36).substring(2, 8).toUpperCase();

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <div className="max-w-lg w-full text-center">
        {/* Success Icon */}
        <div className="w-20 h-20 mx-auto mb-8 rounded-full bg-success/10 flex items-center justify-center">
          <Icon name="check" size="xl" className="text-success" />
        </div>

        <h1 className="font-display text-4xl tracking-wide mb-4">
          Pedido Confirmado!
        </h1>

        <p className="text-foreground-muted mb-8">
          Obrigado por sua compra. Você receberá um e-mail com os detalhes do seu pedido.
        </p>

        {/* Order Info */}
        <div className="bg-background-secondary border border-border p-6 mb-8 text-left">
          <div className="flex justify-between items-center mb-4 pb-4 border-b border-border">
            <span className="text-foreground-muted">Número do pedido</span>
            <span className="font-medium text-gold">{orderNumber}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-foreground-muted">Status</span>
            <span className="text-success">Aguardando pagamento</span>
          </div>
        </div>

        {/* PIX QR Code placeholder */}
        <div className="bg-background-secondary border border-border p-8 mb-8">
          <h3 className="font-display text-xl mb-4">Pague com PIX</h3>
          <div className="w-48 h-48 mx-auto bg-background border border-border flex items-center justify-center mb-4">
            <span className="text-foreground-subtle text-sm">QR Code</span>
          </div>
          <p className="text-sm text-foreground-muted mb-4">
            Escaneie o QR Code acima ou copie o código PIX abaixo
          </p>
          <button className="w-full p-3 bg-background border border-gold text-gold text-sm hover:bg-gold hover:text-background transition-colors">
            Copiar código PIX
          </button>
        </div>

        <div className="flex flex-col sm:flex-row gap-4">
          <Button variant="primary" fullWidth asChild>
            <Link href="/conta/pedidos">Acompanhar pedido</Link>
          </Button>
          <Button variant="secondary" fullWidth asChild>
            <Link href="/">Continuar comprando</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
