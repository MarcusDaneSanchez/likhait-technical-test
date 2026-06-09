import React, { useState } from "react";
import { Modal, TextField, Button } from "../vibes";
import { createCategory } from "../services/api";

interface AddCategoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreated?: (category: { id: number; name: string }) => void;
}

export function AddCategoryModal({ isOpen, onClose, onCreated }: AddCategoryModalProps) {
  const [name, setName] = useState("");
  const [isCreating, setIsCreating] = useState(false);

  const handleCreate = async () => {
    if (!name.trim()) return;
    setIsCreating(true);
    try {
      const created = await createCategory(name.trim());
      setName("");
      onCreated?.(created);
      onClose();
    } catch (e) {
      console.error("Failed to create category", e);
    } finally {
      setIsCreating(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Add Category">
      <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
        <TextField
          label="Category name"
          type="text"
          value={name}
          onChange={(e) => setName((e.target as HTMLInputElement).value)}
          fullWidth
          required
        />

        <div style={{ display: "flex", gap: "0.5rem", justifyContent: "flex-end" }}>
          <Button type="button" variant="secondary" onClick={onClose} disabled={isCreating}>
            Cancel
          </Button>
          <Button type="button" variant="primary" onClick={handleCreate} disabled={isCreating}>
            {isCreating ? "Creating..." : "Create"}
          </Button>
        </div>
      </div>
    </Modal>
  );
}

export default AddCategoryModal;
