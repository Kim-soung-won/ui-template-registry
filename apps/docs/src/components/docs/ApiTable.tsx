interface ApiRow {
  prop: string;
  type: string;
  default: string;
  desc: string;
}

interface ApiTableProps {
  data: ApiRow[];
}

export function ApiTable({ data }: ApiTableProps) {
  return (
    <div className="mt-6 overflow-hidden border border-slate-200 dark:border-slate-800 rounded-xl shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left border-collapse">
          <thead className="bg-slate-50 dark:bg-slate-900/50 text-slate-700 dark:text-slate-300 font-semibold border-b border-slate-200 dark:border-slate-800">
            <tr>
              <th className="px-4 py-3">Prop</th>
              <th className="px-4 py-3">Type</th>
              <th className="px-4 py-3">Default</th>
              <th className="px-4 py-3">Description</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {data.map((row, idx) => (
              <tr
                key={idx}
                className="bg-white dark:bg-transparent hover:bg-slate-50/50 dark:hover:bg-slate-900/30 transition-colors"
              >
                <td className="px-4 py-3 font-mono text-pink-600 dark:text-pink-400 font-medium">
                  {row.prop}
                </td>
                <td className="px-4 py-3 font-mono text-blue-600 dark:text-blue-400 text-xs">
                  {row.type}
                </td>
                <td className="px-4 py-3 text-slate-500 dark:text-slate-400 font-mono text-xs italic">
                  {row.default}
                </td>
                <td className="px-4 py-3 text-slate-700 dark:text-slate-300 leading-relaxed">
                  {row.desc}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
