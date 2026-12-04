/* Banco de preguntas de la clase ia-5.3.2 · Gradiente de política */
Quiz.registrar('ia-5.3.2', [
  { tipo: 'opcion', dificultad: 1, enunciado: '¿Qué devuelve la red de un método de gradiente de política como REINFORCE?',
    opciones: ['La probabilidad de cada acción (a través de sus logits)', 'Un valor Q por acción', 'El estado siguiente', 'La recompensa del paso'], correcta: 0,
    explicacion: 'Es una política estocástica: $\\pi(a \\mid s)$. El agente sortea la acción con esas probabilidades.' },
  { tipo: 'numerica', tolerancia: 0.001,
    generar: function (r) {
      const a = r.int(0, 2), b = r.int(0, 2), c = r.int(0, 3), g = r.pick([0.5, 0.8, 0.9, 1]);
      const G0 = a + g * b + g * g * c;
      return { enunciado: 'Un episodio de tres pasos da recompensas ' + a + ', ' + b + ' y ' + c + ', con $\\gamma = ' + g + '$. ¿Cuánto vale $G_0$?',
        respuesta: G0, explicacion: '$G_0 = r_0 + \\gamma r_1 + \\gamma^2 r_2 = ' + a + ' + ' + g + '\\cdot ' + b + ' + ' + g + '^2\\cdot ' + c + ' = ' + (+G0.toFixed(4)) + '$.' };
    } },
  { tipo: 'numerica', tolerancia: 0.002,
    generar: function (r) {
      const z = r.pick([0.5, 1, 1.5, 2, -1]);
      const p = Math.exp(z) / (Math.exp(z) + 1);
      return { enunciado: 'Una red da logits $(' + z + ', 0)$ para dos acciones. ¿Cuánto vale $\\pi(0)$?',
        respuesta: p, explicacion: 'Softmax: $\\pi(0) = e^{' + z + '}/(e^{' + z + '} + 1) = ' + (+p.toFixed(4)) + '$.' };
    } },
  { tipo: 'vf', enunciado: 'En la pérdida de REINFORCE se pone un signo menos porque los optimizadores de PyTorch minimizan y nosotros queremos maximizar $\\sum \\log\\pi\\cdot G$.', correcta: true,
    explicacion: 'Minimizar $-\\sum\\log\\pi\\cdot G$ equivale a maximizar $\\sum\\log\\pi\\cdot G$.' },
  { tipo: 'opcion', enunciado: 'En CartPole todas las recompensas son +1. Sin línea base, ¿qué le pasa a cada acción de un episodio en la actualización de REINFORCE?',
    opciones: ['Todas se refuerzan, más cuanto mayor es su $G_t$', 'Solo se refuerza la última', 'Ninguna cambia', 'Todas se debilitan'], correcta: 0,
    explicacion: 'Todos los $G_t$ son positivos, así que todas las acciones suben. Distinguir las buenas de las malas exige promediar muchos episodios: de ahí el ruido.' },
  { tipo: 'vf', enunciado: 'Restar una línea base que depende solo del estado cambia el gradiente esperado de la política.', correcta: false,
    explicacion: 'No lo cambia (no introduce sesgo); solo reduce la varianza de las estimaciones.' },
  { tipo: 'multiple', enunciado: 'Marca lo que se observó en los bloques 5 a 7 (cuatro semillas, 300 episodios).',
    opciones: ['Sin línea base, dos semillas acabaron con episodios de menos de 10 pasos de media', 'Con línea base, las cuatro semillas acabaron por encima de 450 pasos de media', 'La desviación típica entre semillas fue menor con línea base', 'La línea base hizo que todas las semillas tardaran más en aprender'], correctas: [0, 1, 2],
    explicacion: 'Sin línea base: 207.0, 9.7, 9.2 y 275.1. Con línea base: 464.4, 500, 500 y 500. Desviación típica entre semillas: 118.3 frente a 15.4.' },
  { tipo: 'opcion', enunciado: '¿Por qué se escribe <code>v(S).detach()</code> al restar la línea base?',
    opciones: ['Para usar $V$ como un número fijo y que la pérdida de la política no entrene la red $V$', 'Para que $V$ aprenda más rápido', 'Para convertir $V$ en probabilidades', 'Porque PyTorch no puede restar tensores con gradiente'], correcta: 0,
    explicacion: 'La red $V$ se entrena aparte, con su error cuadrático. En la pérdida de la política es solo una referencia.' },
  { tipo: 'numerica', enunciado: 'Una política da $\\pi(a) = 0.8$ a la acción que se hizo. ¿Cuánto vale la derivada de $\\log\\pi(a)$ respecto al logit de esa acción?', respuesta: 0.2, tolerancia: 0.001,
    explicacion: 'Para la acción hecha, la derivada respecto a su logit es $1 - \\pi(a) = 0.2$. Cuanto más probable es ya, menos la empuja cada paso.' },
  { tipo: 'opcion', enunciado: 'En el bloque 8, con la misma política fija, ¿qué cambió al usar la línea base 10?',
    opciones: ['La varianza total del gradiente bajó de 4470.48 a 2028.32', 'La varianza subió', 'El gradiente medio pasó a ser cero', 'Los episodios duraron más'], correcta: 0,
    explicacion: 'La política era la misma (los episodios también); solo cambió el peso de cada acción. La varianza se redujo a menos de la mitad.' },
  { tipo: 'opcion', enunciado: '¿Qué método de <code>torch.distributions.Categorical</code> da el logaritmo de la probabilidad de una acción?',
    opciones: ['<code>log_prob(a)</code>', '<code>sample()</code>', '<code>entropy()</code>', '<code>probs</code>'], correcta: 0,
    explicacion: '<code>sample()</code> sortea, <code>entropy()</code> mide la incertidumbre y <code>probs</code> da las probabilidades.' },
  { tipo: 'vf', enunciado: 'REINFORCE puede actualizar la política antes de que acabe el episodio, en cada paso.', correcta: false,
    explicacion: 'Necesita los retornos $G_t$, que dependen de todas las recompensas hasta el final: actualiza al terminar cada episodio.' }
]);
