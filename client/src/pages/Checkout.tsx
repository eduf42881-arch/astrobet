/* Design Philosophy: Neo-Brutalism Digital com Cosmic Futurism
   - Mantém consistência com a home
   - Grid assimétrico para formulário + resumo
   - Animações suaves de entrada
   - Validação visual com feedback
*/

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { motion } from "framer-motion";
import { ArrowLeft, Lock } from "lucide-react";
import { useState } from "react";
import { useLocation } from "wouter";

export default function Checkout() {
  const [, setLocation] = useLocation();
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    cpf: "",
    paymentMethod: "pix",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handlePaymentMethodChange = (value: string) => {
    setFormData((prev) => ({
      ...prev,
      paymentMethod: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simular processamento de pagamento
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // Aqui você integraria com um gateway de pagamento real (Stripe, PagSeguro, etc)
    console.log("Dados de checkout:", formData);

    setIsSubmitting(false);
    // Redirecionar para página de sucesso
    alert("Pagamento processado com sucesso!");
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Background gradient */}
      <div className="fixed inset-0 bg-gradient-to-b from-background via-background to-[#1a0f3d] z-0" />

      {/* Decorative elements */}
      <div className="absolute top-10 left-5 w-40 h-40 border-2 border-primary/10 rotate-45 rounded-3xl" />
      <div className="absolute bottom-20 right-10 w-32 h-32 border-2 border-accent/10 -rotate-12 rounded-2xl" />

      <div className="relative z-10">
        {/* Header */}
        <motion.header
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="border-b border-border/50 backdrop-blur-sm sticky top-0 z-20"
        >
          <div className="container py-6 flex items-center justify-between">
            <button
              onClick={() => setLocation("/")}
              className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors group"
            >
              <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
              <span>Voltar</span>
            </button>
            <h1 className="text-2xl font-bold">ASTROBET</h1>
            <div className="w-24" />
          </div>
        </motion.header>

        {/* Main Content */}
        <motion.section
          initial="hidden"
          animate="visible"
          variants={containerVariants}
          className="container py-16 px-6"
        >
          <div className="max-w-5xl mx-auto">
            {/* Title */}
            <motion.div variants={itemVariants} className="mb-12">
              <h2 className="text-[clamp(2rem,4vw,3.5rem)] font-bold mb-4">
                Finalizar assinatura
              </h2>
              <p className="text-muted-foreground text-lg">
                Complete seus dados para acessar o <strong className="text-foreground">Bot ASTROBET</strong>.
              </p>
            </motion.div>

            {/* Checkout Container */}
            <motion.div
              variants={itemVariants}
              className="grid grid-cols-1 lg:grid-cols-3 gap-8"
            >
              {/* Form Section */}
              <div className="lg:col-span-2">
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Full Name */}
                  <div className="space-y-2">
                    <Label htmlFor="fullName" className="text-base">
                      Nome completo
                    </Label>
                    <Input
                      id="fullName"
                      name="fullName"
                      type="text"
                      placeholder="Seu nome completo"
                      value={formData.fullName}
                      onChange={handleChange}
                      required
                      className="bg-card/60 border-border/50 h-12 text-base"
                    />
                  </div>

                  {/* Email */}
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-base">
                      Email
                    </Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="seu@email.com"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="bg-card/60 border-border/50 h-12 text-base"
                    />
                  </div>

                  {/* CPF */}
                  <div className="space-y-2">
                    <Label htmlFor="cpf" className="text-base">
                      CPF
                    </Label>
                    <Input
                      id="cpf"
                      name="cpf"
                      type="text"
                      placeholder="000.000.000-00"
                      value={formData.cpf}
                      onChange={handleChange}
                      required
                      className="bg-card/60 border-border/50 h-12 text-base"
                    />
                  </div>

                  {/* Payment Method */}
                  <div className="space-y-2">
                    <Label htmlFor="payment" className="text-base">
                      Método de pagamento
                    </Label>
                    <Select
                      value={formData.paymentMethod}
                      onValueChange={handlePaymentMethodChange}
                    >
                      <SelectTrigger className="bg-card/60 border-border/50 h-12 text-base">
                        <SelectValue placeholder="Selecione um método" />
                      </SelectTrigger>
                      <SelectContent className="bg-card border-border">
                        <SelectItem value="pix">Pix</SelectItem>
                        <SelectItem value="credit">Cartão de crédito</SelectItem>
                        <SelectItem value="boleto">Boleto</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Submit Button */}
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    size="lg"
                    className="w-full mt-8 h-12 text-base font-bold shadow-[0_20px_50px_rgba(249,115,22,0.4)] hover:shadow-[0_25px_60px_rgba(249,115,22,0.6)] disabled:opacity-50"
                  >
                    {isSubmitting ? "Processando..." : "Confirmar pagamento"}
                  </Button>
                </form>
              </div>

              {/* Order Summary */}
              <div className="lg:col-span-1">
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="bg-card/60 backdrop-blur-md border-2 border-border rounded-3xl p-8 sticky top-24 shadow-lg"
                >
                  <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                    <Lock className="w-5 h-5 text-accent" />
                    Resumo do pedido
                  </h3>

                  <div className="space-y-4 mb-6">
                    {/* Plan Item */}
                    <div className="flex justify-between items-center pb-4 border-b border-border/50">
                      <span className="text-muted-foreground">Plano ASTROBET</span>
                      <span className="font-semibold text-foreground">R$ 49,90</span>
                    </div>

                    {/* Duration Item */}
                    <div className="flex justify-between items-center pb-4 border-b border-border/50">
                      <span className="text-muted-foreground">Acesso mensal</span>
                      <span className="font-semibold text-foreground">30 dias</span>
                    </div>

                    {/* Total */}
                    <div className="flex justify-between items-center pt-4 border-t-2 border-accent/50">
                      <span className="font-bold text-lg">Total</span>
                      <span className="text-2xl font-bold text-accent">R$ 49,90</span>
                    </div>
                  </div>

                  {/* Terms */}
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Ao continuar, você concorda com os <strong>Termos de Uso</strong> e
                    <strong> Política de Reembolso</strong>.
                  </p>

                  {/* Security Badge */}
                  <div className="mt-6 pt-6 border-t border-border/50 flex items-center gap-2 text-xs text-muted-foreground">
                    <Lock className="w-4 h-4 text-accent" />
                    <span>Checkout seguro com SSL</span>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </motion.section>

        {/* Footer */}
        <footer className="border-t border-border/50 py-8 px-6 text-center text-sm text-muted-foreground backdrop-blur-sm">
          © 2026 — ASTROBET • Checkout seguro
        </footer>
      </div>
    </div>
  );
}
