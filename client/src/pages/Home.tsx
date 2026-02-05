/* Design Philosophy: Neo-Brutalism Digital com Cosmic Futurism
   - Geometria ousada e assimétrica
   - Contraste dramático roxo/laranja
   - Profundidade com sombras projetadas
   - Micro-interações responsivas
*/

import { Button } from "@/components/ui/button";
import Mascot from "@/components/Mascot";
import { motion } from "framer-motion";
import { useLocation } from "wouter";

export default function Home() {
  const [, setLocation] = useLocation();
  const heroImageUrl = "https://private-us-east-1.manuscdn.com/sessionFile/zAcjMHFXwh1XqC5QySyYNK/sandbox/pt1MqexPEey6Qo6TsSeTNs-img-1_1770261210000_na1fn_YXN0cm9iZXQtaGVyby1iZw.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvekFjak1IRlh3aDFYcUM1UXlTeVlOSy9zYW5kYm94L3B0MU1xZXhQRWV5NlFvNlRzU2VUTnMtaW1nLTFfMTc3MDI2MTIxMDAwMF9uYTFmbl9ZWE4wY205aVpYUXRhR1Z5YnkxaVp3LnBuZz94LW9zcy1wcm9jZXNzPWltYWdlL3Jlc2l6ZSx3XzE5MjAsaF8xOTIwL2Zvcm1hdCx3ZWJwL3F1YWxpdHkscV84MCIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=fM9JjGEWIisKrHgOIqj1Xxw2V~t8~Quckw8k1rAStrKii0kS1Zr4xb6s2uzkyymS99Wy7Dqgc4m0~hlLmwtNpYMjZb8IrH6zYoWh51Ob5Kfe~a9fLAUiEAk-XVTDAyuZ1CTryp5LBMPhGRpMWsKPdRTO1suTBjPDU6YA6n38mqYT4I9f23p9Fo5WmRrPIN5lVDr0ED-Z-sGNlyep9XU3a1uLUFQu~wmMXak9dMYSu~vyGLXK2BZ0HxNTIwU1k~Xj~ruQVo7isWY~7J~yKw5EdItbIIzbVi5yj3D3p7s7KHr9PCyxjRtLd1DSTYOJ2iyvxkMTNFm9jUQrW1SquopqLA__";
  
  const botImageUrl = "https://private-us-east-1.manuscdn.com/sessionFile/zAcjMHFXwh1XqC5QySyYNK/sandbox/pt1MqexPEey6Qo6TsSeTNs-img-2_1770261196000_na1fn_YXN0cm9iZXQtYm90LXZpc3VhbA.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvekFjak1IRlh3aDFYcUM1UXlTeVlOSy9zYW5kYm94L3B0MU1xZXhQRWV5NlFvNlRzU2VUTnMtaW1nLTJfMTc3MDI2MTE5NjAwMF9uYTFmbl9ZWE4wY205aVpYUXRZbTkwTFhacGMzVmhiQS5wbmc~eC1vc3MtcHJvY2Vzcz1pbWFnZS9yZXNpemUsd18xOTIwLGhfMTkyMC9mb3JtYXQsd2VicC9xdWFsaXR5LHFfODAiLCJDb25kaXRpb24iOnsiRGF0ZUxlc3NUaGFuIjp7IkFXUzpFcG9jaFRpbWUiOjE3OTg3NjE2MDB9fX1dfQ__&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=CUTukGdKNk0jIFgQ7k8QGdDQAPk4rkmNE~XuutNL9d~r9Gc46JHAY4g--kNV7MbOb-CCZAcg9j~2hmBbdDokugVkkHLM3Gte8mDgWNDLCOB9nheK2hY-N7SJsfJ64VdKlK1sRA6DdV0tPugSxuWOrG1P9EqQ2Z7vg0ikeuLSdRIa~8VXKlHg~3P990oYPekQpmEHghV3xSc9-iZ-S3peh6oO~8YZZlmwpdHsjxkPngwR3glzzUJq8XDwKdZFfqOAXKjYzSgs8EIj2~5ew4KnZoYT30OaHXqt3vJZMjyMzlvwTETmftZC3KCcYvWJeiJu7nN5s1gM8Hxer-znySs0gQ__";
  
  const realtimeImageUrl = "https://private-us-east-1.manuscdn.com/sessionFile/zAcjMHFXwh1XqC5QySyYNK/sandbox/pt1MqexPEey6Qo6TsSeTNs-img-3_1770261200000_na1fn_YXN0cm9iZXQtcmVhbHRpbWUtdmlzdWFs.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvekFjak1IRlh3aDFYcUM1UXlTeVlOSy9zYW5kYm94L3B0MU1xZXhQRWV5NlFvNlRzU2VUTnMtaW1nLTNfMTc3MDI2MTIwMDAwMF9uYTFmbl9ZWE4wY205aVpYUXRjbVZoYkhScGJXVXRkbWx6ZFdGcy5wbmc~eC1vc3MtcHJvY2Vzcz1pbWFnZS9yZXNpemUsd18xOTIwLGhfMTkyMC9mb3JtYXQsd2VicC9xdWFsaXR5LHFfODAiLCJDb25kaXRpb24iOnsiRGF0ZUxlc3NUaGFuIjp7IkFXUzpFcG9jaFRpbWUiOjE3OTg3NjE2MDB9fX1dfQ__&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=G8PVvFpC601RyRZyW3XS02Cb156yM85fE2--e~i2OEpgvT04EXgxDC~Wow1FkV0mYv~dJXfLHRqrLCm-k8f77v5FJMnSigAtvCS73qU1vB6I197Wn9EzRkk0cweioZfCourx7gY0VvEZCSBYpInDGu6t9KQaXAMc2iHRoyWuzVwGIGcaGilIfdP6B61URVN7u6Dtx5Rippqj-p1ZZ6mHgWSQ0-WwHIVDUPkP-HqPYcPHQNG78UlGfYdRsIwW8SEIxJ8CM3bFgaLEjdz81YmpHmJIx8wZsHXyIPRNwO2~pIcLjUuXSnpD0zUoet9kvxnIGODu7OOjGbLegNQaK0lNSg__";
  
  const responsibleImageUrl = "https://private-us-east-1.manuscdn.com/sessionFile/zAcjMHFXwh1XqC5QySyYNK/sandbox/pt1MqexPEey6Qo6TsSeTNs-img-4_1770261195000_na1fn_YXN0cm9iZXQtcmVzcG9uc2libGUtdmlzdWFs.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvekFjak1IRlh3aDFYcUM1UXlTeVlOSy9zYW5kYm94L3B0MU1xZXhQRWV5NlFvNlRzU2VUTnMtaW1nLTRfMTc3MDI2MTE5NTAwMF9uYTFmbl9ZWE4wY205aVpYUXRjbVZ6Y0c5dWMybGliR1V0ZG1semRXRnMucG5nP3gtb3NzLXByb2Nlc3M9aW1hZ2UvcmVzaXplLHdfMTkyMCxoXzE5MjAvZm9ybWF0LHdlYnAvcXVhbGl0eSxxXzgwIiwiQ29uZGl0aW9uIjp7IkRhdGVMZXNzVGhhbiI6eyJBV1M6RXBvY2hUaW1lIjoxNzk4NzYxNjAwfX19XX0_&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=Tu5Wcxt2NgKNUT5D1ebNuZr3WFh91ORskwLh4EHzJWHe5yjj8soYmtQD73yFchk4Bw519UsReW35IIqyK~ZKnbUUWZxw0bNihGYOk9JE324Xnb5ONrvyUBXWuM6bI8gscHMbu5WDs95XlX~u1VkGNH~OrARSwMNKzkjSBfy4WSANzsFf351UrD2tVIl8zDhkbTIdoSc55FWqbcAS7cehert0~Ru90-YCWlHk2-LhpAo53B9nJyIs60qtVoLf4ycOyKuKTMNsAommjjq1D1P-~qkqL37G4JGpfuiaRjgxiwrauD1RXKMqLX0phWHsee0czOoKJteVaH0FL7g5DG8XXw__";
  
  const patternUrl = "https://private-us-east-1.manuscdn.com/sessionFile/zAcjMHFXwh1XqC5QySyYNK/sandbox/pt1MqexPEey6Qo6TsSeTNs-img-5_1770261193000_na1fn_YXN0cm9iZXQtcGF0dGVybi10ZXh0dXJl.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvekFjak1IRlh3aDFYcUM1UXlTeVlOSy9zYW5kYm94L3B0MU1xZXhQRWV5NlFvNlRzU2VUTnMtaW1nLTVfMTc3MDI2MTE5MzAwMF9uYTFmbl9ZWE4wY205aVpYUXRjR0YwZEdWeWJpMTBaWGgwZFhKbC5wbmc~eC1vc3MtcHJvY2Vzcz1pbWFnZS9yZXNpemUsd18xOTIwLGhfMTkyMC9mb3JtYXQsd2VicC9xdWFsaXR5LHFfODAiLCJDb25kaXRpb24iOnsiRGF0ZUxlc3NUaGFuIjp7IkFXUzpFcG9jaFRpbWUiOjE3OTg3NjE2MDB9fX1dfQ__&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=UD2ZRikXRq3qfxXr2U3m2UsO6gf7MfUjMxxYCsIhzuavjgxXS3pLHqqbp7dsokJZMxvpYYidCi~I7K0Fn2axKtsj3MU8AVkY~WC7ES4HatVJh2LZ30qInzkyUwGwF5APZ9nbvJTol1QQWEHbG5GMQNTMkgzxd9ZbSd~cmzWIx-PMJCFr0fjPl5XCgj~K-2gKlHdiPrejlQ151D2LsoXayultTJ-mQx046CDOCajoEEOq~yPtPi8NmSV8v87h9RAZ1~FzgwzxJR5Gl-I-iqMG6RzG~z~Y6pXgLM0CctJn0slqw5utbAuaNk3LNz6DDbSXdL~BmolhdyIYlCWnurO8tw__";

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 40, rotateX: -15 },
    visible: {
      opacity: 1,
      y: 0,
      rotateX: 0,
      transition: {
        duration: 0.7,
      },
    },
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Background pattern overlay */}
      <div 
        className="fixed inset-0 opacity-[0.03] pointer-events-none z-0"
        style={{
          backgroundImage: `url(${patternUrl})`,
          backgroundRepeat: 'repeat',
          backgroundSize: '400px 400px',
        }}
      />

      {/* Hero Section */}
      <motion.section
        initial="hidden"
        animate="visible"
        variants={containerVariants}
        className="relative min-h-[90vh] flex items-center justify-center overflow-hidden"
      >
        {/* Hero background image */}
        <div 
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: `url(${heroImageUrl})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            opacity: 0.4,
          }}
        />
        
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/80 to-background z-[1]" />

        <div className="container relative z-10 text-center px-6 py-20">
          <motion.h1
            variants={itemVariants}
            className="text-[clamp(3rem,8vw,6rem)] font-extrabold leading-[0.95] tracking-tight mb-6"
          >
            ASTRO<span className="text-accent">BET</span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="text-[clamp(1.125rem,2.5vw,1.5rem)] text-muted-foreground max-w-3xl mx-auto mb-10 leading-relaxed"
          >
            Bot de <strong className="text-foreground font-semibold">tips em tempo real</strong> para apostas legalizadas,
            oferecendo liberdade financeira e diversão com responsabilidade.
          </motion.p>

          <motion.div variants={itemVariants}>
            <Button
              size="lg"
              onClick={() => setLocation("/checkout")}
              className="text-lg px-10 py-7 rounded-full font-bold shadow-[0_20px_50px_rgba(249,115,22,0.4)] hover:shadow-[0_25px_60px_rgba(249,115,22,0.6)] hover:scale-105 transition-all duration-300"
            >
              Começar agora
            </Button>
          </motion.div>
        </div>

        {/* Mascot */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="absolute bottom-10 right-8 md:bottom-20 md:right-16"
        >
          <Mascot size="lg" animate={true} />
        </motion.div>

        {/* Decorative geometric shapes */}
        <div className="absolute top-20 left-10 w-32 h-32 border-4 border-accent/20 rotate-45 rounded-2xl" />
        <div className="absolute bottom-32 right-16 w-24 h-24 border-4 border-primary/30 -rotate-12 rounded-xl" />
      </motion.section>

      {/* Product Section */}
      <section className="relative py-24 px-6">
        <div className="container">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-[clamp(2.5rem,5vw,4rem)] font-bold mb-16 text-center"
          >
            O que estamos vendendo
          </motion.h2>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={containerVariants}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto"
          >
            {/* Card 1: Bot inteligente */}
            <motion.div
              variants={cardVariants}
              whileHover={{ 
                y: -8, 
                rotateY: 5,
                transition: { duration: 0.3 } 
              }}
              className="group relative bg-card/60 backdrop-blur-md border-2 border-border rounded-3xl p-8 shadow-[8px_8px_0px_0px_rgba(91,33,182,0.3)] hover:shadow-[12px_12px_0px_0px_rgba(91,33,182,0.5)] transition-all duration-300"
              style={{ transformStyle: 'preserve-3d' }}
            >
              <div className="mb-6 w-20 h-20 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center border-2 border-accent/40">
                <img 
                  src={botImageUrl} 
                  alt="Bot inteligente" 
                  className="w-16 h-16 object-cover rounded-xl"
                />
              </div>
              <h3 className="text-2xl font-bold mb-4 group-hover:text-accent transition-colors">
                Bot inteligente
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Sistema automatizado que envia tips em tempo real,
                baseado em análise contínua.
              </p>
            </motion.div>

            {/* Card 2: Tempo real */}
            <motion.div
              variants={cardVariants}
              whileHover={{ 
                y: -8, 
                rotateY: 5,
                transition: { duration: 0.3 } 
              }}
              className="group relative bg-card/60 backdrop-blur-md border-2 border-border rounded-3xl p-8 shadow-[8px_8px_0px_0px_rgba(249,115,22,0.3)] hover:shadow-[12px_12px_0px_0px_rgba(249,115,22,0.5)] transition-all duration-300"
              style={{ transformStyle: 'preserve-3d' }}
            >
              <div className="mb-6 w-20 h-20 rounded-2xl bg-gradient-to-br from-accent/20 to-primary/20 flex items-center justify-center border-2 border-primary/40">
                <img 
                  src={realtimeImageUrl} 
                  alt="Tempo real" 
                  className="w-16 h-16 object-cover rounded-xl"
                />
              </div>
              <h3 className="text-2xl font-bold mb-4 group-hover:text-primary transition-colors">
                Tempo real
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Nada de sinais atrasados. As informações chegam
                no momento certo para a tomada de decisão.
              </p>
            </motion.div>

            {/* Card 3: Uso responsável */}
            <motion.div
              variants={cardVariants}
              whileHover={{ 
                y: -8, 
                rotateY: 5,
                transition: { duration: 0.3 } 
              }}
              className="group relative bg-card/60 backdrop-blur-md border-2 border-border rounded-3xl p-8 shadow-[8px_8px_0px_0px_rgba(91,33,182,0.3)] hover:shadow-[12px_12px_0px_0px_rgba(91,33,182,0.5)] transition-all duration-300"
              style={{ transformStyle: 'preserve-3d' }}
            >
              <div className="mb-6 w-20 h-20 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center border-2 border-accent/40">
                <img 
                  src={responsibleImageUrl} 
                  alt="Uso responsável" 
                  className="w-16 h-16 object-cover rounded-xl"
                />
              </div>
              <h3 className="text-2xl font-bold mb-4 group-hover:text-accent transition-colors">
                Uso responsável
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Focado em apostas legalizadas, entretenimento
                e gestão consciente.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="relative py-20 px-6">
        <div className="container max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-[clamp(2rem,4vw,3rem)] font-bold mb-6">
              Contato
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Utilize nossos canais oficiais para entrar em contato.
              <br />
              <em className="text-sm">(Esta seção pode ser editada livremente.)</em>
            </p>
          </motion.div>
        </div>
      </section>

      {/* Legal Sections */}
      <section className="relative py-20 px-6 space-y-16">
        <div className="container max-w-5xl space-y-16">
          {/* Política de Reembolso */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-card/40 backdrop-blur-sm border-2 border-border rounded-3xl p-10 shadow-lg"
          >
            <h2 className="text-[clamp(1.75rem,3.5vw,2.5rem)] font-bold mb-6">
              Política de Reembolso
            </h2>
            <p className="text-muted-foreground leading-relaxed text-lg">
              O cliente poderá solicitar reembolso conforme as condições
              informadas no momento da contratação. Os prazos, critérios
              e exceções serão apresentados de forma clara antes da confirmação
              do pagamento.
            </p>
          </motion.div>

          {/* Termos de Uso */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="bg-card/40 backdrop-blur-sm border-2 border-border rounded-3xl p-10 shadow-lg"
          >
            <h2 className="text-[clamp(1.75rem,3.5vw,2.5rem)] font-bold mb-6">
              Termos de Uso
            </h2>
            <p className="text-muted-foreground leading-relaxed text-lg">
              A ASTROBET fornece informações e tips para apostas legalizadas,
              não garantindo qualquer tipo de lucro. Todas as decisões são de
              responsabilidade do usuário. Ao utilizar este site, o usuário
              concorda integralmente com estes termos.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative py-12 px-6 border-t border-border/50">
        <div className="container text-center">
          <p className="text-muted-foreground text-sm">
            © 2026 — ASTROBET • Todos os direitos reservados
          </p>
        </div>
      </footer>
    </div>
  );
}
