import prisma from "@/lib/prisma";

const page = async () => {
  /* RESGATAR OS DADOS DOS CLIENTES */

  /* variável clients recebe o json completo dos clientes */
  const clients = await prisma.client.findMany();

  return (
    <>
      <ol>
        {clients.map((client) => (
          <li key={client.id}>{client.name}</li>
        ))}
      </ol>
    </>
  );
};
export default page;
