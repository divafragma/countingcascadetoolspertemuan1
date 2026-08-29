import React, { useState } from 'react';
import { 
  X, Save, Plus, Trash2, ShieldAlert, Sparkles, 
  Layers, Tag, Network, FileText, CheckCircle2 
} from 'lucide-react';
import { CaseData, DifficultyLevel, CaseStatus, InformationBlock, ExplorationBlock, RelationNode } from '../../types';

interface CaseEditorModalProps {
  initialCase?: CaseData | null;
  onSave: (caseData: CaseData) => void;
  onClose: () => void;
}

export const CaseEditorModal: React.FC<CaseEditorModalProps> = ({
  initialCase,
  onSave,
  onClose
}) => {
  const isEditing = !!initialCase;

  const [activeTab, setActiveTab] = useState<'main' | 'infoBlocks' | 'layers' | 'relation'>('main');

  // Form states
  const [caseId, setCaseId] = useState(initialCase?.caseId || `CC-${Date.now().toString().slice(-4)}`);
  const [title, setTitle] = useState(initialCase?.title || '');
  const [text, setText] = useState(initialCase?.text || '');
  const [topic, setTopic] = useState(initialCase?.topic || 'Kaidah Pencacahan');
  const [subtopic, setSubtopic] = useState(initialCase?.subtopic || 'Aturan Perkalian & Penjumlahan');
  const [difficulty, setDifficulty] = useState<DifficultyLevel>(initialCase?.difficulty || 'Sedang');
  const [status, setStatus] = useState<CaseStatus>(initialCase?.status || 'Active');
  const [options, setOptions] = useState<string[]>(
    initialCase?.options || ['A. ', 'B. ', 'C. ', 'D. ', 'E. ']
  );
  const [answerKey, setAnswerKey] = useState(initialCase?.answerKey || '');

  // Information Blocks
  const [infoBlocks, setInfoBlocks] = useState<InformationBlock[]>(
    initialCase?.informationBlocks || [
      {
        id: `ib-${Date.now()}-1`,
        label: 'Konteks Kasus',
        value: '',
        description: '',
        order: 1,
        type: 'REVEAL',
        highlightText: ''
      }
    ]
  );

  // Exploration Blocks
  const [explorationBlocks, setExplorationBlocks] = useState<ExplorationBlock[]>(
    initialCase?.explorationBlocks || [
      { id: `eb-1`, type: 'CONTEXT', title: 'Konteks & Latar Kasus', content: '', order: 1 },
      { id: `eb-2`, type: 'OBJECTS', title: 'Objek & Elemen Kasus', content: '', order: 2 },
      { id: `eb-3`, type: 'CHOICES', title: 'Pilihan & Ketersediaan', content: '', order: 3 },
      { id: `eb-4`, type: 'CONDITIONS', title: 'Kondisi & Batasan Khusus', content: '', order: 4 },
      { id: `eb-5`, type: 'STRUCTURE', title: 'Peta Struktur Relasi', content: '', order: 5 }
    ]
  );

  // Relation Data
  const [relationTitle, setRelationTitle] = useState(initialCase?.relationData?.title || 'Struktur Informasi Kasus');
  const [relationType, setRelationType] = useState<'tree' | 'sequence' | 'slots'>(
    initialCase?.relationData?.type || 'tree'
  );
  const [relationNotes, setRelationNotes] = useState(initialCase?.relationData?.notes || '');
  const [relationNodes, setRelationNodes] = useState<RelationNode[]>(
    initialCase?.relationData?.nodes || [
      {
        id: 'node-root',
        label: 'OBJEK UTAMA',
        type: 'root',
        children: [
          { id: 'node-c1', label: 'Komponen 1', type: 'category' },
          { id: 'node-c2', label: 'Komponen 2', type: 'category' }
        ]
      }
    ]
  );

  // Handlers for Options
  const handleAddOption = () => {
    setOptions([...options, '']);
  };
  const handleUpdateOption = (index: number, val: string) => {
    const updated = [...options];
    updated[index] = val;
    setOptions(updated);
  };
  const handleRemoveOption = (index: number) => {
    setOptions(options.filter((_, i) => i !== index));
  };

  // Handlers for Information Blocks
  const handleAddInfoBlock = () => {
    const newBlock: InformationBlock = {
      id: `ib-${Date.now()}`,
      label: 'Fakta Baru',
      value: '',
      description: '',
      order: infoBlocks.length + 1,
      type: 'REVEAL',
      highlightText: ''
    };
    setInfoBlocks([...infoBlocks, newBlock]);
  };

  const handleUpdateInfoBlock = (index: number, field: keyof InformationBlock, val: unknown) => {
    const updated = [...infoBlocks];
    updated[index] = { ...updated[index], [field]: val };
    setInfoBlocks(updated);
  };

  const handleRemoveInfoBlock = (index: number) => {
    setInfoBlocks(infoBlocks.filter((_, i) => i !== index));
  };

  // Handlers for Exploration Blocks
  const handleUpdateExplorationBlock = (index: number, field: keyof ExplorationBlock, val: unknown) => {
    const updated = [...explorationBlocks];
    updated[index] = { ...updated[index], [field]: val };
    setExplorationBlocks(updated);
  };

  // Handle Form Submit
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!caseId.trim() || !title.trim() || !text.trim()) {
      alert('Harap lengkapi Kode Kasus, Judul Kasus, dan Teks Kasus Asli.');
      return;
    }

    const payload: CaseData = {
      caseId: caseId.trim().toUpperCase(),
      title: title.trim(),
      text: text.trim(),
      topic: topic.trim(),
      subtopic: subtopic.trim(),
      difficulty,
      status,
      options: options.filter(o => o.trim().length > 0),
      answerKey: answerKey.trim() || undefined,
      informationBlocks: infoBlocks,
      explorationBlocks: explorationBlocks,
      relationData: {
        title: relationTitle,
        type: relationType,
        nodes: relationNodes,
        notes: relationNotes
      },
      usageCount: initialCase?.usageCount || 0,
      createdAt: initialCase?.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    onSave(payload);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#030206]/90 p-3 sm:p-6 backdrop-blur-md overflow-y-auto">
      <div className="relative my-8 w-full max-w-4xl rounded-2xl border border-[#69021E]/60 bg-[#09050e] shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#69021E]/40 bg-[#021233]/40 px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#AA0235]/20 border border-[#AA0235]/40 text-[#fef08a]">
              <FileText className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-display text-base sm:text-lg font-bold text-white">
                {isEditing ? `Edit Kasus: ${caseId}` : 'Tambah Kasus Baru Guru'}
              </h3>
              <p className="text-xs text-slate-300">
                Konten guru bersifat otoritatif dan disajikan persis tanpa modifikasi otomatis.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-2 text-slate-400 hover:bg-[#69021E]/30 hover:text-white transition"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-[#69021E]/40 bg-[#030206] px-6 pt-2 gap-2 overflow-x-auto">
          <button
            type="button"
            onClick={() => setActiveTab('main')}
            className={`flex items-center gap-2 border-b-2 px-4 py-2.5 text-xs font-semibold transition whitespace-nowrap ${
              activeTab === 'main'
                ? 'border-[#AA0235] text-[#fef08a]'
                : 'border-transparent text-slate-400 hover:text-white'
            }`}
          >
            <FileText className="h-4 w-4" />
            <span>Teks & Opsi Kasus</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('infoBlocks')}
            className={`flex items-center gap-2 border-b-2 px-4 py-2.5 text-xs font-semibold transition whitespace-nowrap ${
              activeTab === 'infoBlocks'
                ? 'border-[#AA0235] text-[#fef08a]'
                : 'border-transparent text-slate-400 hover:text-white'
            }`}
          >
            <Tag className="h-4 w-4" />
            <span>Blok Informasi ({infoBlocks.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('layers')}
            className={`flex items-center gap-2 border-b-2 px-4 py-2.5 text-xs font-semibold transition whitespace-nowrap ${
              activeTab === 'layers'
                ? 'border-[#AA0235] text-[#fef08a]'
                : 'border-transparent text-slate-400 hover:text-white'
            }`}
          >
            <Layers className="h-4 w-4" />
            <span>Lapisan Eksplorasi ({explorationBlocks.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('relation')}
            className={`flex items-center gap-2 border-b-2 px-4 py-2.5 text-xs font-semibold transition whitespace-nowrap ${
              activeTab === 'relation'
                ? 'border-[#AA0235] text-[#fef08a]'
                : 'border-transparent text-slate-400 hover:text-white'
            }`}
          >
            <Network className="h-4 w-4" />
            <span>Struktur Relasi</span>
          </button>
        </div>

        {/* Scrollable Form Body */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* TAB 1: MAIN DETAILS & VERBATIM TEXT */}
          {activeTab === 'main' && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase">
                    Kode Kasus (Case ID) *
                  </label>
                  <input
                    type="text"
                    value={caseId}
                    onChange={(e) => setCaseId(e.target.value)}
                    placeholder="Contoh: CC-001"
                    className="mt-1.5 w-full rounded-xl border border-[#69021E]/50 bg-[#021233]/50 px-3.5 py-2 text-sm font-mono text-[#fef08a] focus:border-[#AA0235] focus:outline-none"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase">
                    Tingkat Kesulitan
                  </label>
                  <select
                    value={difficulty}
                    onChange={(e) => setDifficulty(e.target.value as DifficultyLevel)}
                    className="mt-1.5 w-full rounded-xl border border-[#69021E]/50 bg-[#021233]/50 px-3.5 py-2 text-sm text-slate-200 focus:border-[#AA0235] focus:outline-none"
                  >
                    <option value="Mudah">Mudah</option>
                    <option value="Sedang">Sedang</option>
                    <option value="Tantangan">Tantangan</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase">
                    Status Kasus
                  </label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value as CaseStatus)}
                    className="mt-1.5 w-full rounded-xl border border-[#69021E]/50 bg-[#021233]/50 px-3.5 py-2 text-sm text-slate-200 focus:border-[#AA0235] focus:outline-none"
                  >
                    <option value="Active">Active (Tersedia untuk Sesi)</option>
                    <option value="Draft">Draft (Disimpan Sementara)</option>
                    <option value="Archived">Archived</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase">
                  Judul Kasus *
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Contoh: Pemilihan Pengurus Yayasan Pendidikan"
                  className="mt-1.5 w-full rounded-xl border border-[#69021E]/50 bg-[#021233]/50 px-3.5 py-2 text-sm text-white focus:border-[#AA0235] focus:outline-none"
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase">
                    Topik
                  </label>
                  <input
                    type="text"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    placeholder="Kaidah Pencacahan"
                    className="mt-1.5 w-full rounded-xl border border-[#69021E]/50 bg-[#021233]/50 px-3.5 py-2 text-sm text-slate-200 focus:border-[#AA0235] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase">
                    Subtopik / Konsep
                  </label>
                  <input
                    type="text"
                    value={subtopic}
                    onChange={(e) => setSubtopic(e.target.value)}
                    placeholder="Aturan Perkalian / Permutasi / Kombinasi"
                    className="mt-1.5 w-full rounded-xl border border-[#69021E]/50 bg-[#021233]/50 px-3.5 py-2 text-sm text-slate-200 focus:border-[#AA0235] focus:outline-none"
                  />
                </div>
              </div>

              {/* Exact Verbatim Case Text */}
              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase">
                  Teks Kasus Asli (Authoritative Case Text) *
                </label>
                <textarea
                  rows={4}
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  placeholder="Masukkan kalimat soal/kasus persis seperti yang dirancang guru..."
                  className="mt-1.5 w-full rounded-xl border border-[#69021E]/50 bg-[#021233]/50 p-3.5 text-sm text-slate-200 focus:border-[#AA0235] focus:outline-none leading-relaxed"
                  required
                />
                <p className="mt-1 text-[11px] text-[#fef9c3]">
                  Teks ini akan disajikan persis tanpa parafrase atau pengubahan angka otomatis.
                </p>
              </div>

              {/* Options */}
              <div className="rounded-xl border border-[#69021E]/50 bg-[#021233]/30 p-4">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-slate-300 uppercase">
                    Pilihan Jawaban (Opsional)
                  </label>
                  <button
                    type="button"
                    onClick={handleAddOption}
                    className="flex items-center gap-1 text-xs text-[#fef08a] hover:underline"
                  >
                    <Plus className="h-3.5 w-3.5" /> Tambah Pilihan
                  </button>
                </div>
                <div className="mt-2.5 space-y-2">
                  {options.map((opt, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <input
                        type="text"
                        value={opt}
                        onChange={(e) => handleUpdateOption(idx, e.target.value)}
                        placeholder={`Pilihan ${String.fromCharCode(65 + idx)}`}
                        className="flex-1 rounded-lg border border-[#69021E]/40 bg-[#030206] px-3 py-1.5 text-xs text-slate-200 focus:border-[#AA0235] focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => handleRemoveOption(idx)}
                        className="p-1.5 text-slate-400 hover:text-rose-400"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Protected Teacher Answer Key */}
              <div className="rounded-xl border border-[#AA0235]/40 bg-[#69021E]/20 p-4">
                <div className="flex items-center gap-2 text-[#fef08a] font-semibold text-xs">
                  <ShieldAlert className="h-4 w-4" />
                  <span>KUNCI JAWABAN & CATATAN VALIDASI GURU (TEACHER ONLY)</span>
                </div>
                <input
                  type="text"
                  value={answerKey}
                  onChange={(e) => setAnswerKey(e.target.value)}
                  placeholder="Contoh: C (12 susunan — 3 × 2 × 2)"
                  className="mt-2 w-full rounded-xl border border-[#AA0235]/40 bg-[#030206] px-3.5 py-2 text-xs font-mono text-white placeholder:text-slate-500 focus:border-[#AA0235] focus:outline-none"
                />
                <p className="mt-1 text-[11px] text-slate-300">
                  Data ini <strong>terproteksi penuh</strong> dan <strong>tidak akan pernah</strong> dikirim atau ditampilkan di antarmuka Mode Siswa.
                </p>
              </div>
            </div>
          )}

          {/* TAB 2: INFORMATION BLOCKS */}
          {activeTab === 'infoBlocks' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <p className="text-xs text-slate-300">
                  Blok informasi berisi fakta-fakta spesifik yang telah dipetakan guru dari teks kasus.
                </p>
                <button
                  type="button"
                  onClick={handleAddInfoBlock}
                  className="flex items-center gap-1.5 rounded-xl bg-[#AA0235]/20 border border-[#AA0235]/40 px-3 py-1.5 text-xs font-semibold text-[#fef08a] hover:bg-[#AA0235]/30"
                >
                  <Plus className="h-3.5 w-3.5" /> Tambah Blok Informasi
                </button>
              </div>

              <div className="space-y-3">
                {infoBlocks.map((blk, idx) => (
                  <div key={blk.id || idx} className="rounded-xl border border-[#69021E]/50 bg-[#021233]/40 p-4 space-y-3">
                    <div className="flex items-center justify-between border-b border-[#69021E]/40 pb-2">
                      <span className="font-mono text-xs font-bold text-[#fef08a]">
                        Blok #{idx + 1} ({blk.type})
                      </span>
                      <button
                        type="button"
                        onClick={() => handleRemoveInfoBlock(idx)}
                        className="text-xs text-rose-400 hover:text-rose-300 flex items-center gap-1"
                      >
                        <Trash2 className="h-3.5 w-3.5" /> Hapus
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] font-semibold text-slate-300">Label Blok</label>
                        <input
                          type="text"
                          value={blk.label}
                          onChange={(e) => handleUpdateInfoBlock(idx, 'label', e.target.value)}
                          placeholder="Contoh: Jumlah Calon Ketua"
                          className="mt-1 w-full rounded-lg border border-[#69021E]/40 bg-[#030206] px-3 py-1.5 text-xs text-slate-200 focus:border-[#AA0235] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-slate-300">Tipe Interaksi</label>
                        <select
                          value={blk.type}
                          onChange={(e) => handleUpdateInfoBlock(idx, 'type', e.target.value)}
                          className="mt-1 w-full rounded-lg border border-[#69021E]/40 bg-[#030206] px-3 py-1.5 text-xs text-slate-200 focus:border-[#AA0235] focus:outline-none"
                        >
                          <option value="REVEAL">REVEAL (Ungkap Bertahap)</option>
                          <option value="HIGHLIGHT">HIGHLIGHT (Penanda Khusus)</option>
                          <option value="SEQUENCE">SEQUENCE (Urutan Berurutan)</option>
                          <option value="CATEGORY">CATEGORY (Kategori Item)</option>
                          <option value="RELATION">RELATION (Hubungan Objek)</option>
                          <option value="TEXT_INSPECTION">TEXT_INSPECTION (Inspeksi Teks)</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-semibold text-slate-300">Nilai / Nilai Fakta (Value)</label>
                      <input
                        type="text"
                        value={blk.value}
                        onChange={(e) => handleUpdateInfoBlock(idx, 'value', e.target.value)}
                        placeholder="Contoh: 3 calon ketua (K1, K2, K3)"
                        className="mt-1 w-full rounded-lg border border-[#69021E]/40 bg-[#030206] px-3 py-1.5 text-xs text-[#fef08a] focus:border-[#AA0235] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-semibold text-slate-300">
                        Potongan Teks untuk Highlight Interaktif (Substring dari Teks Kasus)
                      </label>
                      <input
                        type="text"
                        value={blk.highlightText || ''}
                        onChange={(e) => handleUpdateInfoBlock(idx, 'highlightText', e.target.value)}
                        placeholder="Ketik kalimat/kata dari teks soal yang jika diklik akan membuka blok ini..."
                        className="mt-1 w-full rounded-lg border border-[#69021E]/40 bg-[#030206] px-3 py-1.5 text-xs text-slate-200 font-mono focus:border-[#AA0235] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-semibold text-slate-300">Penjelasan Tambahan Guru</label>
                      <input
                        type="text"
                        value={blk.description || ''}
                        onChange={(e) => handleUpdateInfoBlock(idx, 'description', e.target.value)}
                        placeholder="Catatan klarifikasi informasi tanpa memberikan rumus/jawaban..."
                        className="mt-1 w-full rounded-lg border border-[#69021E]/40 bg-[#030206] px-3 py-1.5 text-xs text-slate-300 focus:border-[#AA0235] focus:outline-none"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: EXPLORATION LAYERS */}
          {activeTab === 'layers' && (
            <div className="space-y-4">
              <p className="text-xs text-slate-300">
                Konfigurasikan isi setiap kartu lapisan eksplorasi (Cascade Cards) yang akan dibuka bertahap oleh siswa.
              </p>

              <div className="space-y-3">
                {explorationBlocks.map((layer, idx) => (
                  <div key={layer.id || idx} className="rounded-xl border border-[#69021E]/50 bg-[#021233]/40 p-4 space-y-2.5">
                    <div className="flex items-center justify-between border-b border-[#69021E]/40 pb-2">
                      <span className="font-mono text-xs font-bold text-[#fef9c3]">
                        Lapisan #{idx + 1}: {layer.type}
                      </span>
                    </div>

                    <div>
                      <label className="block text-[11px] font-semibold text-slate-300">Judul Lapisan</label>
                      <input
                        type="text"
                        value={layer.title}
                        onChange={(e) => handleUpdateExplorationBlock(idx, 'title', e.target.value)}
                        className="mt-1 w-full rounded-lg border border-[#69021E]/40 bg-[#030206] px-3 py-1.5 text-xs text-white focus:border-[#AA0235] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-semibold text-slate-300">Konten Penjelasan Lapisan</label>
                      <textarea
                        rows={2}
                        value={layer.content}
                        onChange={(e) => handleUpdateExplorationBlock(idx, 'content', e.target.value)}
                        className="mt-1 w-full rounded-lg border border-[#69021E]/40 bg-[#030206] p-2.5 text-xs text-slate-200 focus:border-[#AA0235] focus:outline-none"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: RELATION & STRUCTURE */}
          {activeTab === 'relation' && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase">
                    Judul Diagram Struktur
                  </label>
                  <input
                    type="text"
                    value={relationTitle}
                    onChange={(e) => setRelationTitle(e.target.value)}
                    placeholder="Contoh: Struktur Pemilihan Pengurus"
                    className="mt-1.5 w-full rounded-xl border border-[#69021E]/50 bg-[#021233]/50 px-3.5 py-2 text-xs text-slate-200 focus:border-[#AA0235] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase">
                    Tipe Diagram
                  </label>
                  <select
                    value={relationType}
                    onChange={(e) => setRelationType(e.target.value as 'tree' | 'sequence' | 'slots')}
                    className="mt-1.5 w-full rounded-xl border border-[#69021E]/50 bg-[#021233]/50 px-3.5 py-2 text-xs text-slate-200 focus:border-[#AA0235] focus:outline-none"
                  >
                    <option value="tree">Tree (Pohon Percabangan)</option>
                    <option value="sequence">Sequence (Urutan Linear Tahapan)</option>
                    <option value="slots">Slots (Kotak Pengisian Tempat / Filling Slots)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase">
                  Catatan Struktur Hubungan
                </label>
                <input
                  type="text"
                  value={relationNotes}
                  onChange={(e) => setRelationNotes(e.target.value)}
                  placeholder="Contoh: Penempatan sesi bersifat linear dan berurutan..."
                  className="mt-1.5 w-full rounded-xl border border-[#69021E]/50 bg-[#021233]/50 px-3.5 py-2 text-xs text-slate-200 focus:border-[#AA0235] focus:outline-none"
                />
              </div>

              <div className="rounded-xl border border-[#710755]/40 bg-[#710755]/15 p-4 text-xs text-[#fef9c3]">
                <span className="font-semibold">Format Visual Node: </span>
                Diagram relasi menyajikan visualisasi struktur data kasus bagi siswa tanpa menghasilkan formula matematika otomatis.
              </div>
            </div>
          )}
        </form>

        {/* Footer Actions */}
        <div className="flex items-center justify-end gap-3 border-t border-[#69021E]/40 bg-[#021233]/40 px-6 py-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-[#69021E]/50 bg-[#030206] px-4 py-2 text-xs font-semibold text-slate-300 hover:bg-[#69021E]/30 transition"
          >
            Batal
          </button>
          <button
            type="button"
            onClick={handleSubmit}
            className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#AA0235] via-[#69021E] to-[#710755] px-5 py-2 text-xs font-bold text-white hover:from-[#AA0235]/90 hover:to-[#710755]/90 active:scale-95 transition shadow-lg"
          >
            <Save className="h-4 w-4 text-[#fef08a]" />
            <span>Simpan Kasus Guru</span>
          </button>
        </div>
      </div>
    </div>
  );
};
