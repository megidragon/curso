/* Banco de preguntas — 4.1.2 Potenciales termodinámicos, Legendre y relaciones de Maxwell */
Quiz.registrar('4.1.2', [
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: '¿Cuáles son las variables naturales de la energía libre de Gibbs $G$?',
    opciones: ['$T$, $p$, $N$', '$S$, $V$, $N$', '$T$, $V$, $N$', '$S$, $p$, $N$'],
    correcta: 0,
    explicacion: '$\\dd G=-S\\dd T+V\\dd p+\\mu\\dd N$. $S,V$ son las de $U$; $T,V$ las de $F$; $S,p$ las de $H$.'
  },
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: '¿Qué relación de Maxwell se obtiene de $\\dd F=-S\\dd T-p\\dd V$?',
    opciones: ['$(\\partial S/\\partial V)_T=(\\partial p/\\partial T)_V$', '$(\\partial S/\\partial p)_T=-(\\partial V/\\partial T)_p$', '$(\\partial T/\\partial V)_S=-(\\partial p/\\partial S)_V$', '$(\\partial T/\\partial p)_S=(\\partial V/\\partial S)_p$'],
    correcta: 0,
    explicacion: 'Igualando derivadas cruzadas de $F(T,V)$: $\\partial^2F/\\partial V\\partial T$ da $-(\\partial S/\\partial V)_T=-(\\partial p/\\partial T)_V$.'
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'A presión constante, el calor absorbido reversiblemente por un sistema es igual a su variación de entalpía.',
    correcta: true,
    explicacion: '$\\dd H=T\\dd S+V\\dd p$; con $\\dd p=0$ queda $\\dd H=T\\dd S=\\delta Q_{\\rm rev}$.'
  },
  {
    tipo: 'expresion', dificultad: 2,
    enunciado: 'Calcula la transformada de Legendre $g(p)=f(x)-px$ (con $p=f\'(x)$) de $f(x)=\\e^{x}$, para $p\\gt0$.',
    respuesta: 'p - p*ln(p)', variables: ['p'], dominio: { p: [0.2, 5] },
    explicacion: '$p=\\e^x\\Rightarrow x=\\ln p$, y $g=p-p\\ln p$. Comprobación: $g\'(p)=-\\ln p=-x$.'
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const T = r.pick([250, 300, 350, 400, 500]), p = r.pick([1, 2, 5, 10]) * 1e5;
      // gas ideal: C_p - C_V por mol
      return {
        enunciado: 'Para un gas ideal a $T=' + T + '$ K y $p=' + (p / 1e5) + '$ bar, calcula $C_{p,m}-C_{V,m}=TV_m\\alpha^2/\\kappa_T$ (por mol).',
        respuesta: 8.314462618,
        explicacion: 'Gas ideal: $\\alpha=1/T$, $\\kappa_T=1/p$, $V_m=RT/p$, luego $TV_m\\alpha^2/\\kappa_T=T\\,(RT/p)\\,p/T^2=R=8.314$ J mol⁻¹ K⁻¹, independiente de $T$ y $p$ (relación de Mayer).'
      };
    },
    unidad: 'J mol⁻¹ K⁻¹', tolerancia: 0.005
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const gases = [['N₂', 1.370, 0.0387], ['Ar', 1.355, 0.03201], ['O₂', 1.382, 0.03186], ['CO₂', 3.640, 0.04267]];
      const g = r.pick(gases), T = 2 * g[1] / (0.08314462618 * g[2]);
      return {
        enunciado: 'Con el modelo de van der Waals ($a=' + g[1] + '$ L² bar mol⁻², $b=' + g[2] + '$ L/mol), estima la temperatura de inversión de Joule-Thomson a baja presión del ' + g[0] + '. Usa $R=0.08314$ L bar mol⁻¹ K⁻¹.',
        respuesta: T,
        explicacion: '$T_{\\rm inv}=2a/(Rb)=2\\times' + g[1] + '/(0.08314\\times' + g[2] + ')\\approx' + T.toFixed(0) + '$ K. El modelo tiende a sobreestimar el valor real.'
      };
    },
    unidad: 'K', tolerancia: 0.01
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: 'Marca las afirmaciones correctas sobre la energía libre de Helmholtz $F=U-TS$.',
    opciones: ['$-\\Delta F$ es el trabajo máximo extraíble a temperatura constante', 'En equilibrio a $T$ y $V$ fijos, $F$ es mínima', '$p=-(\\partial F/\\partial V)_T$', '$F$ es siempre igual a $\\mu N$'],
    correctas: [0, 1, 2],
    explicacion: 'Las tres primeras se siguen de $\\dd F=-S\\dd T-p\\dd V$ y de $\\delta Q\\le T\\dd S$. Es $G$, no $F$, quien vale $\\mu N$ (relación de Euler); $F=\\mu N-pV$.'
  },
  {
    tipo: 'vf', dificultad: 2,
    enunciado: 'Conocer $U$ como función de $T$ y $V$, $U(T,V)$, contiene toda la información termodinámica del sistema.',
    correcta: false,
    explicacion: '$U(T,V)$ no es una relación fundamental: $T=\\partial U/\\partial S$ es una derivada de $U$ y sustituirla pierde información. Las funciones completas son $U(S,V)$, $F(T,V)$, $H(S,p)$ o $G(T,p)$.'
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const a = r.pick([0.137, 0.364, 0.1355]), n = 1, V1 = r.pick([1, 2]) * 1e-3, V2 = V1 * r.pick([2, 3, 4]);
      const dUdV = a / (V1 * V1);
      return {
        enunciado: 'Para un mol de gas de van der Waals con $a=' + a + '$ Pa m⁶ mol⁻², calcula $(\\partial U/\\partial V)_T$ cuando $V=' + (V1 * 1000) + '$ L.',
        respuesta: dUdV,
        explicacion: 'Ecuación de la energía: $(\\partial U/\\partial V)_T=T(\\partial p/\\partial T)_V-p=\\dfrac{RT}{V-b}-\\left(\\dfrac{RT}{V-b}-\\dfrac{a}{V^2}\\right)=\\dfrac{a}{V^2}=' + Math.round(dUdV) + '$ Pa (J/m³).'
      };
    },
    unidad: 'Pa', tolerancia: 0.01
  },
  {
    tipo: 'opcion', dificultad: 3,
    enunciado: 'En el coeficiente de Joule-Thomson $\\mu_{JT}=V(T\\alpha-1)/C_p$, ¿qué término se ha obtenido con una relación de Maxwell?',
    opciones: ['$(\\partial S/\\partial p)_T=-(\\partial V/\\partial T)_p$', '$(\\partial S/\\partial V)_T=(\\partial p/\\partial T)_V$', '$(\\partial T/\\partial V)_S=-(\\partial p/\\partial S)_V$', 'Ninguno: es la primera ley'],
    correcta: 0,
    explicacion: '$(\\partial H/\\partial p)_T=T(\\partial S/\\partial p)_T+V$, y la relación de Maxwell de $G$ convierte $(\\partial S/\\partial p)_T$ en $-V\\alpha$.'
  },
  {
    tipo: 'numerica', dificultad: 3,
    enunciado: 'Un líquido a 300 K tiene $\\alpha=2.0\\times10^{-4}$ K⁻¹, $\\kappa_T=5.0\\times10^{-10}$ Pa⁻¹ y volumen molar $V_m=1.8\\times10^{-5}$ m³/mol. Calcula $C_{p,m}-C_{V,m}$.',
    respuesta: 300 * 1.8e-5 * 4e-8 / 5e-10, unidad: 'J mol⁻¹ K⁻¹', tolerancia: 0.01,
    explicacion: '$TV_m\\alpha^2/\\kappa_T=300\\times1.8\\times10^{-5}\\times4.0\\times10^{-8}/5.0\\times10^{-10}=0.432$ J mol⁻¹ K⁻¹: menos del 1 % de $C_p$ típico de un líquido (≈ 75 J mol⁻¹ K⁻¹ para el agua).'
  },
  {
    tipo: 'vf', dificultad: 3,
    enunciado: 'La relación de Gibbs-Duhem implica que, en un fluido simple de un componente, $\\mu$ queda determinado si se conocen $T$ y $p$.',
    correcta: true,
    explicacion: '$N\\dd\\mu=-S\\dd T+V\\dd p$: $\\mu=\\mu(T,p)$. En efecto, $G(T,p,N)=N\\mu(T,p)$ por extensividad.'
  }
]);
