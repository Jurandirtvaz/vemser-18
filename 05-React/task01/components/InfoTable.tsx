type InfoTableProps = {
    colunas: [string, string];
    linhas: [string, string][];
};

export default function InfoTable({ colunas, linhas }: InfoTableProps) {
    return (
        <table className="w-full text-left border-slate-300">
            <thead className="bg-slate-100">
                <tr>
                    <th className="p-2 border-b">{colunas[0]}</th>
                    <th className="p-2 border-b">{colunas[1]}</th>
                </tr>
            </thead>
            <tbody>
                {linhas.map(([a, b]) => (
                    <tr key={a} className="border-b last:border-b-0">
                        <td className="p-2 font-medium">{a}</td>
                        <td className="p-2">{b}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
}