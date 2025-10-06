import Container from "@/components/Container";
import Card from "@/components/Card";
import { listObjectsSql, createObjectSql, deleteObjectSql } from "../sql-actions";

export const metadata = {
  title: "Objetos · Catálogo Cósmico",
  description: "Navegue e gerencie seus objetos celestes.",
};

export default async function ObjectsPage() {
  const objects = await listObjectsSql();
  return (
    <Container>
      <div className="py-10 space-y-6">
        <div className="flex items-end justify-between gap-4">
          <h1 className="text-3xl font-bold">Objetos</h1>
        </div>

        <Card className="p-4">
          <form action={createObjectSql} className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input name="name" placeholder="Nome" className="border rounded px-3 py-2" required />
            <input name="type" placeholder="Tipo" className="border rounded px-3 py-2" required />
            <input name="distanceLy" type="number" step="any" placeholder="Distância (anos-luz)" className="border rounded px-3 py-2" required />
            <input name="description" placeholder="Descrição (opcional)" className="border rounded px-3 py-2 sm:col-span-2" />
            <button className="bg-black text-white px-4 py-2 rounded sm:col-span-2">Adicionar objeto</button>
          </form>
        </Card>

        <div className="space-y-3">
          {objects.map((o) => (
            <Card key={o.id} className="p-4 flex items-start justify-between gap-4">
              <div>
                <div className="font-semibold">{o.name} <span className="opacity-60">({o.type})</span></div>
                <div className="text-sm opacity-80">{o.distanceLy} anos-luz de distância</div>
                {o.description ? <div className="text-sm mt-1">{o.description}</div> : null}
              </div>
              <form action={async () => { "use server"; await deleteObjectSql(o.id); }}>
                <button className="text-red-400 hover:underline">Excluir</button>
              </form>
            </Card>
          ))}
          {objects.length === 0 ? (
            <div className="opacity-70">Nenhum objeto ainda. Adicione o primeiro acima.</div>
          ) : null}
        </div>
      </div>
    </Container>
  );
}

