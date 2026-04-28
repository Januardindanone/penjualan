import Table from "../../components/ui/Table";

export default function BarangTable({ data, onEdit, onDelete, onHarga }) {
  const columns = [
    { key: "nama", label: "Nama Barang" },
    {
      key: "harga",
      label: "Harga",
      render: (row) => (
        <span class="text-blue-600 cursor-pointer" onClick={() => onHarga(row)}>
          {row.harga}
        </span>
      ),
    },
  ];

  const actions = [
    { label: "Ubah", onClick: onEdit },
    { label: "Hapus", onClick: onDelete },
  ];

  return <Table columns={columns} data={data} actions={actions} />;
}
