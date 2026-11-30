import React, { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, ChevronDown, ChevronUp, Loader2 } from 'lucide-react';
import { ConfirmModal } from '../components/common/ConfirmModal';
import { AIButton } from '../components/ai/AIButton';
import adminApiClient from '../services/adminApiClient';
import type { AdminFaq } from '../types/admin';
import toast from 'react-hot-toast';

const DUMMY: AdminFaq[] = [
  { id: 1, question: 'Berapa kedalaman sumur bor yang bisa dikerjakan?', answer: 'Kami dapat mengerjakan pengeboran hingga kedalaman 120 meter atau lebih tergantung kondisi lapangan dan kebutuhan debit air.', order: 1, is_active: true, created_at: '', updated_at: '' },
  { id: 2, question: 'Berapa lama proses pengeboran sumur?', answer: 'Proses pengeboran biasanya memakan waktu 1-3 hari tergantung kedalaman, jenis tanah, dan kondisi lapangan.', order: 2, is_active: true, created_at: '', updated_at: '' },
  { id: 3, question: 'Apakah ada garansi untuk pekerjaan pengeboran?', answer: 'Ya, kami memberikan garansi pekerjaan dan konsultasi after-service untuk memastikan sumur bor berfungsi optimal.', order: 3, is_active: true, created_at: '', updated_at: '' },
];

export const ContentPage: React.FC = () => {
  const [faqs, setFaqs] = useState<AdminFaq[]>([]);
  const [loading, setLoading] = useState(true);
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [addingNew, setAddingNew] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<AdminFaq | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [newFaq, setNewFaq] = useState({ question: '', answer: '' });
  const [editFaq, setEditFaq] = useState({ question: '', answer: '' });

  useEffect(() => {
    setLoading(true);
    adminApiClient
      .get<{ data: AdminFaq[] }>('/faqs')
      .then((r) => setFaqs(r.data.data))
      .catch(() => setFaqs(DUMMY))
      .finally(() => setLoading(false));
  }, []);

  const handleAdd = async () => {
    if (!newFaq.question || !newFaq.answer) {
      toast.error('Pertanyaan dan jawaban wajib diisi');
      return;
    }
    try {
      const r = await adminApiClient.post<{ data: AdminFaq }>('/faqs', { ...newFaq, order: faqs.length + 1 });
      setFaqs((prev) => [...prev, r.data.data]);
      setNewFaq({ question: '', answer: '' });
      setAddingNew(false);
      toast.success('FAQ berhasil ditambahkan');
    } catch {
      // fallback
      setFaqs((prev) => [...prev, { id: Date.now(), ...newFaq, order: prev.length + 1, is_active: true, created_at: '', updated_at: '' }]);
      setNewFaq({ question: '', answer: '' });
      setAddingNew(false);
      toast.success('FAQ berhasil ditambahkan (lokal)');
    }
  };

  const startEdit = (faq: AdminFaq) => {
    setEditingId(faq.id);
    setEditFaq({ question: faq.question, answer: faq.answer });
  };

  const handleEdit = async (id: number) => {
    try {
      await adminApiClient.put(`/faqs/${id}`, editFaq);
      setFaqs((prev) => prev.map((f) => (f.id === id ? { ...f, ...editFaq } : f)));
      setEditingId(null);
      toast.success('FAQ diperbarui');
    } catch {
      setFaqs((prev) => prev.map((f) => (f.id === id ? { ...f, ...editFaq } : f)));
      setEditingId(null);
      toast.success('FAQ diperbarui (lokal)');
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await adminApiClient.delete(`/faqs/${deleteTarget.id}`);
      setFaqs((prev) => prev.filter((f) => f.id !== deleteTarget.id));
      toast.success('FAQ dihapus');
      setDeleteTarget(null);
    } catch {
      toast.error('Gagal menghapus FAQ');
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="space-y-4 sm:space-y-5 w-full">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="text-base sm:text-lg font-bold text-slate-800">Konten Website</h2>
          <p className="text-xs sm:text-sm text-slate-500">Kelola FAQ dan konten informatif website</p>
        </div>
        <button
          onClick={() => setAddingNew(true)}
          className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 sm:px-4 sm:py-2.5 bg-blue-600 text-white text-xs sm:text-sm font-medium rounded-xl hover:bg-blue-700 transition-colors w-full sm:w-auto"
        >
          <Plus size={15} />
          Tambah FAQ
        </button>
      </div>

      {/* Add new FAQ form */}
      {addingNew && (
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-5 space-y-3">
          <h3 className="font-semibold text-slate-700 text-sm">FAQ Baru</h3>
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-xs font-medium text-slate-600">Pertanyaan</label>
              <AIButton
                fieldLabel="pertanyaan FAQ"
                prompt="Buatkan 1 pertanyaan FAQ yang sering ditanyakan pelanggan tentang jasa pengeboran sumur bor di Bogor"
                onResult={(t) => setNewFaq((p) => ({ ...p, question: t }))}
              />
            </div>
            <input
              value={newFaq.question}
              onChange={(e) => setNewFaq((p) => ({ ...p, question: e.target.value }))}
              placeholder="Contoh: Berapa lama proses pengeboran?"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-xs font-medium text-slate-600">Jawaban</label>
              <AIButton
                fieldLabel="jawaban FAQ"
                prompt={`Buatkan jawaban yang informatif dan profesional untuk pertanyaan FAQ: "${newFaq.question || 'tentang jasa pengeboran sumur'}"`}
                onResult={(t) => setNewFaq((p) => ({ ...p, answer: t }))}
              />
            </div>
            <textarea
              value={newFaq.answer}
              onChange={(e) => setNewFaq((p) => ({ ...p, answer: e.target.value }))}
              rows={3}
              placeholder="Jawaban detail..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
            />
          </div>
          <div className="flex gap-2">
            <button onClick={() => setAddingNew(false)} className="px-4 py-2 text-sm border border-slate-200 rounded-xl text-slate-600 hover:bg-slate-50 transition-colors">Batal</button>
            <button onClick={handleAdd} className="px-4 py-2 text-sm bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors">Simpan FAQ</button>
          </div>
        </div>
      )}

      {/* FAQ list */}
      {loading ? (
        <div className="flex items-center justify-center py-16">
          <Loader2 size={24} className="text-blue-500 animate-spin" />
        </div>
      ) : (
        <div className="space-y-3">
          {faqs.map((faq) => (
            <div key={faq.id} className="bg-white rounded-xl border border-slate-200 overflow-hidden">
              {editingId === faq.id ? (
                <div className="p-5 space-y-3">
                  <input
                    value={editFaq.question}
                    onChange={(e) => setEditFaq((p) => ({ ...p, question: e.target.value }))}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <textarea
                    value={editFaq.answer}
                    onChange={(e) => setEditFaq((p) => ({ ...p, answer: e.target.value }))}
                    rows={3}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                  />
                  <div className="flex gap-2">
                    <button onClick={() => setEditingId(null)} className="px-3 py-1.5 text-sm border border-slate-200 rounded-lg text-slate-600">Batal</button>
                    <button onClick={() => handleEdit(faq.id)} className="px-3 py-1.5 text-sm bg-blue-600 text-white rounded-lg">Simpan</button>
                  </div>
                </div>
              ) : (
                <>
                  <button
                    onClick={() => setExpandedId(expandedId === faq.id ? null : faq.id)}
                    className="w-full flex items-center justify-between p-4 text-left"
                  >
                    <span className="font-medium text-slate-800 text-sm pr-4">{faq.question}</span>
                    {expandedId === faq.id ? (
                      <ChevronUp size={16} className="text-slate-400 shrink-0" />
                    ) : (
                      <ChevronDown size={16} className="text-slate-400 shrink-0" />
                    )}
                  </button>
                  {expandedId === faq.id && (
                    <div className="px-4 pb-4">
                      <p className="text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">{faq.answer}</p>
                      <div className="flex gap-2 mt-3">
                        <button onClick={() => startEdit(faq)} className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 transition-colors">
                          <Pencil size={12} /> Edit
                        </button>
                        <button onClick={() => setDeleteTarget(faq)} className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg border border-red-200 text-red-600 hover:bg-red-50 transition-colors">
                          <Trash2 size={12} /> Hapus
                        </button>
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>
          ))}
        </div>
      )}

      <ConfirmModal
        isOpen={!!deleteTarget}
        title="Hapus FAQ?"
        message={`"${deleteTarget?.question}" akan dihapus permanen.`}
        confirmLabel="Ya, Hapus"
        dangerous
        loading={deleting}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
};
