const candidatos = [
  { nome: "Lucas", notaTecnica: 8.5, possuiPortfolio: true },
  { nome: "Mariana", notaTecnica: 6.0, possuiPortfolio: true },
  { nome: "Pedro", notaTecnica: 9.0, possuiPortfolio: false },
  { nome: "Juliana", notaTecnica: 7.5, possuiPortfolio: true },
  { nome: "Rafael", notaTecnica: 5.5, possuiPortfolio: false }
];

const aprovados = candidatos.filter((candidato) => {
  return candidato.notaTecnica >= 7.0 && candidato.possuiPortfolio === true;
});

console.log("Candidatos aprovados:", aprovados);
