import { useState } from 'react'
import { X } from 'lucide-react'

const emptyForm = {
  area: 'criancas',
  title: '',
  faixa: '',
  sinais: '',
  oQueFazer: '',
  atividadeTitulo: '',
  atividadeDescricao: '',
  quandoBuscarAjuda: '',
}

const labelClass = 'font-mono text-[11px] uppercase tracking-label text-ink-soft'
const inputClass =
  'mt-1.5 w-full rounded-sm border border-hairline bg-paper px-3 py-2 font-sans text-sm text-ink focus-visible:border-ink'

export default function NewSituationForm({ defaultArea, onSave, onClose }) {
  const [form, setForm] = useState({ ...emptyForm, area: defaultArea })

  const update = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.title.trim() || !form.faixa.trim() || !form.sinais.trim() || !form.oQueFazer.trim()) {
      return
    }

    onSave({
      area: form.area,
      title: form.title.trim(),
      faixa: form.faixa.trim(),
      sinais: form.sinais.split('\n').map((s) => s.trim()).filter(Boolean),
      oQueFazer: form.oQueFazer.split('\n').map((s) => s.trim()).filter(Boolean),
      atividade: {
        titulo: form.atividadeTitulo.trim(),
        descricao: form.atividadeDescricao.trim(),
      },
      ...(form.quandoBuscarAjuda.trim()
        ? { quandoBuscarAjuda: form.quandoBuscarAjuda.trim() }
        : {}),
    })
  }

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-ink/40 p-4 py-8 sm:p-6">
      <div className="w-full max-w-xl rounded-sm border border-hairline bg-card p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="font-serif text-2xl italic text-ink">Nova situação</h2>
            <p className="mt-1 font-mono text-[11px] uppercase tracking-label text-ink-soft">
              Adicionar ao catálogo
            </p>
          </div>
          <button
            onClick={onClose}
            aria-label="Fechar formulário"
            className="rounded-sm p-1 text-ink-soft hover:text-ink"
          >
            <X className="h-5 w-5" strokeWidth={1.5} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-5">
          <div>
            <span className={labelClass}>Área</span>
            <div className="mt-1.5 flex gap-2">
              <button
                type="button"
                onClick={() => setForm((f) => ({ ...f, area: 'criancas' }))}
                className={`rounded-sm border px-3 py-1.5 font-mono text-xs uppercase tracking-label ${
                  form.area === 'criancas'
                    ? 'border-kids bg-kids-soft text-kids'
                    : 'border-hairline text-ink-soft'
                }`}
              >
                Crianças
              </button>
              <button
                type="button"
                onClick={() => setForm((f) => ({ ...f, area: 'adultos' }))}
                className={`rounded-sm border px-3 py-1.5 font-mono text-xs uppercase tracking-label ${
                  form.area === 'adultos'
                    ? 'border-adults bg-adults-soft text-adults'
                    : 'border-hairline text-ink-soft'
                }`}
              >
                Adultos
              </button>
            </div>
          </div>

          <label className="block">
            <span className={labelClass}>Título</span>
            <input
              type="text"
              required
              value={form.title}
              onChange={update('title')}
              className={inputClass}
              placeholder="Ex: Recusa em fazer a lição de casa"
            />
          </label>

          <label className="block">
            <span className={labelClass}>Faixa etária / contexto</span>
            <input
              type="text"
              required
              value={form.faixa}
              onChange={update('faixa')}
              className={inputClass}
              placeholder="Ex: 6 a 10 anos"
            />
          </label>

          <label className="block">
            <span className={labelClass}>Sinais (um por linha)</span>
            <textarea
              required
              rows={3}
              value={form.sinais}
              onChange={update('sinais')}
              className={inputClass}
              placeholder={'Recusa sentar para estudar\nChoro ao abrir o caderno'}
            />
          </label>

          <label className="block">
            <span className={labelClass}>O que fazer (um passo por linha)</span>
            <textarea
              required
              rows={3}
              value={form.oQueFazer}
              onChange={update('oQueFazer')}
              className={inputClass}
              placeholder={'Divida a tarefa em partes menores\nOfereça uma pausa curta'}
            />
          </label>

          <div className="grid gap-5 sm:grid-cols-2">
            <label className="block">
              <span className={labelClass}>Nome da atividade</span>
              <input
                type="text"
                value={form.atividadeTitulo}
                onChange={update('atividadeTitulo')}
                className={inputClass}
                placeholder="Ex: Quadro de tarefas"
              />
            </label>
            <label className="block">
              <span className={labelClass}>Descrição da atividade</span>
              <input
                type="text"
                value={form.atividadeDescricao}
                onChange={update('atividadeDescricao')}
                className={inputClass}
                placeholder="Descreva brevemente"
              />
            </label>
          </div>

          <label className="block">
            <span className={labelClass}>Quando buscar ajuda profissional (opcional)</span>
            <textarea
              rows={2}
              value={form.quandoBuscarAjuda}
              onChange={update('quandoBuscarAjuda')}
              className={inputClass}
            />
          </label>

          <div className="flex justify-end gap-3 border-t border-hairline pt-5">
            <button
              type="button"
              onClick={onClose}
              className="rounded-sm border border-hairline px-4 py-2 font-mono text-xs uppercase tracking-label text-ink-soft hover:text-ink"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="rounded-sm border border-ink bg-ink px-4 py-2 font-mono text-xs uppercase tracking-label text-paper hover:bg-ink/90"
            >
              Salvar situação
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
