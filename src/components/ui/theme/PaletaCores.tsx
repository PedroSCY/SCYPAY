'use client'; 

const tokens = {
  identidade: [
    { name: 'Primary', prefix: 'primary' },
    { name: 'Secondary', prefix: 'secondary' },
    { name: 'Accent', prefix: 'accent' },
  ],
  variantes: ['lighter', 'light', 'base', 'dark', 'darker'],
  superficies: [
    { label: 'Bg Lv1 (Body)', var: '--bg-lv1'},
    { label: 'Bg Lv2 (Card)', var: '--bg-lv2'},
    { label: 'Bg Lv3 (Modal/Input)', var: '--bg-lv3'},
  ],
  conteudo: [
    { label: 'Fg Lv1 (Title)', var: '--fg-lv1'},
    { label: 'Fg Lv2 (Body)', var: '--fg-lv2'},
    { label: 'Fg Lv3 (Disabled)', var: '--fg-lv3'},
  ],
  outros: [
    { label: 'Border Lv1', var: '--border-lv1'},
    { label: 'Border Lv2', var: '--border-lv2'},
    { label: 'Success', var: '--success',},
    { label: 'Error', var: '--error'},
    { label: 'Warning', var: '--warning'},
  ]
};


const ColorSwatch = ({ name, variableName }: { name: string; variableName: string }) => (
  <div className="flex flex-col items-center gap-2 text-center group">
    <div 
      style={{ backgroundColor: `var(${variableName})` }}
      className="size-16 rounded-xl shadow-inner border border-border-1 group-hover:scale-105 transition-transform duration-300" 
    />
    
    <div className="flex flex-col">
      <span className="text-xs font-semibold text-fg-1">{name}</span>
      <span className="text-[10px] text-fg-3 font-mono opacity-60">{variableName}</span>
    </div>
  </div>
);

export default function ShowcaseTemas() {
  return (
    <div className="min-h-screen bg-bg-1 p-8 md:p-12">
      <div className="max-w-6xl mx-auto flex flex-col items-center gap-16">
        
        <header className="text-center">
          <h1 className="text-4xl font-black text-fg-1 tracking-tighter">Showcase de Temas</h1>
          <p className="text-fg-2 mt-2 max-w-md mx-auto">
            Visualização completa das variáveis de CSS do sistema de design, integrando Tailwind v4 e Mantine v7.
          </p>
        </header>

        <section className="w-full">
          <h2 className="text-sm font-bold text-fg-3 uppercase tracking-widest mb-8 text-center">Identidade (5 Variantes)</h2>
          <div className="flex flex-col gap-10 items-center">
            {tokens.identidade.map((item) => (
              <div key={item.prefix} className="flex flex-col items-center gap-4">
                <h3 className="text-lg font-semibold text-fg-1">{item.name}</h3>
                <div className="flex flex-wrap gap-6 justify-center">
                  {tokens.variantes.map((variant) => {
                    const variableName = `${item.prefix}-${variant}`;
                    const readableName = variant.charAt(0).toUpperCase() + variant.slice(1);
                    return (
                      <ColorSwatch 
                        key={variableName}
                        name={readableName}
                        variableName={`--${variableName}`}
                      />
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </section>

        <div className="h-px w-3/4 bg-border-1" />

        <section className="w-full">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            
            <div className="flex flex-col items-center gap-6">
              <h2 className="text-sm font-bold text-fg-3 uppercase tracking-widest">Superfícies (BGs)</h2>
              <div className="flex flex-wrap gap-5 justify-center">
                {tokens.superficies.map(item => (
                  <ColorSwatch key={item.var} name={item.label} variableName={item.var} />
                ))}
              </div>
            </div>

            <div className="flex flex-col items-center gap-6">
              <h2 className="text-sm font-bold text-fg-3 uppercase tracking-widest">Conteúdo (FGs)</h2>
              <div className="flex flex-wrap gap-5 justify-center">
                {tokens.conteudo.map(item => (
                  <ColorSwatch key={item.var} name={item.label} variableName={item.var} />
                ))}
              </div>
            </div>

            <div className="flex flex-col items-center gap-6">
              <h2 className="text-sm font-bold text-fg-3 uppercase tracking-widest">Bordas & Status</h2>
              <div className="flex flex-wrap gap-5 justify-center">
                {tokens.outros.map(item => (
                  <ColorSwatch key={item.var} name={item.label} variableName={item.var} />
                ))}
              </div>
            </div>

          </div>
        </section>

        <section className="w-full text-center">
          <h2 className="text-sm font-bold text-fg-3 uppercase tracking-widest mb-6">Gradiente base</h2>
          <div className="gradient-base h-20 w-full max-w-2xl mx-auto rounded-2xl shadow-lg border border-border-1 group flex items-center justify-center">
            <span className="text-background font-mono text-xs opacity-0 group-hover:opacity-100 transition-opacity">
              @utility gradient-base
            </span>
          </div>
        </section>

        <section className="w-full text-center">
          <h2 className="text-sm font-bold text-fg-3 uppercase tracking-widest mb-6">Gradiente Customizado</h2>
          <div className="gradient-brand h-20 w-full max-w-2xl mx-auto rounded-2xl shadow-lg border border-border-1 group flex items-center justify-center">
            <span className="text-background font-mono text-xs opacity-0 group-hover:opacity-100 transition-opacity">
              @utility gradient-brand
            </span>
          </div>
        </section>

      </div>
    </div>
  );
}