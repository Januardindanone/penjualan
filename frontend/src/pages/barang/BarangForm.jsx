import FormGeneric from "../../components/form/FormGeneric";

export default function BarangForm({ initial = {}, onSubmit, onClose }) {
  return (
    <FormGeneric
      title={initial.id ? "Ubah Barang" : "Tambah Barang"}
      fields={[
        { key: "nama", label: "Nama Barang" },
        { key: "harga", label: "Harga", type: "number" },
      ]}
      initialValues={initial}
      onSubmit={onSubmit}
      onClose={onClose}
    />
  );
}
