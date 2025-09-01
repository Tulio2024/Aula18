function ListaNomes() {
  const nomes = ["Ana", "Bruno", "Carla", "Diego"];
  return (
    <div>
      <h2>Lista de Nomes</h2>
      <ul>{nomes.map((nome, index) => <li key={index}>{nome}</li>)}</ul>
    </div>
  );
}