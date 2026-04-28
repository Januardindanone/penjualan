import Button from "../ui/Button";

export default function ConfirmAction({
  name,
  actionText = "Hapus",
  actionColor = "red",
  onConfirm,
  onCancel,
}) {
  return (
    <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-lg p-6 w-80 text-center">
        {/* Judul */}
        <p className="text-lg font-semibold mb-4">
          Yakin ingin {actionText.toLowerCase()}{" "}
          <span className="text-gray-700 font-bold">{name}</span>?
        </p>

        {/* Tombol */}
        <div className="flex justify-center gap-4">
          <Button color="gray" type="button" onClick={onCancel}>
            Batal
          </Button>
          <Button color={actionColor} type="button" onClick={onConfirm}>
            {actionText}
          </Button>
        </div>
      </div>
    </div>
  );
}
