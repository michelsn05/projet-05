import { useState } from 'react';

const initialArticles = [
  {
    id: 'ordinateur-portable',
    name: 'Ordinateur Portable Pro 14',
    category: 'Informatique',
    price: 450000,
    description: '',
  },
  {
    id: 'ecran-ips',
    name: 'Écran IPS 27 pouces',
    category: 'Périphériques',
    price: 135000,
    description: '',
  },
  {
    id: 'clavier-mecanique',
    name: 'Clavier Mécanique Sans Fil',
    category: 'Accessoires',
    price: 45000,
    description: '',
  },
];

const categories = ['Informatique', 'Périphériques', 'Accessoires'];

function formatPrice(price) {
  return `${Number(price).toLocaleString('fr-FR')} FCFA`;
}

export default function Catalogue() {
  const [articles, setArticles] = useState(initialArticles);
  const [selectedArticle, setSelectedArticle] = useState(null);
  const [isAddingArticle, setIsAddingArticle] = useState(false);
  const [form, setForm] = useState({
    name: '',
    category: 'Informatique',
    price: '',
    description: '',
  });

  function updateForm(event) {
    setForm((currentForm) => ({
      ...currentForm,
      [event.target.name]: event.target.value,
    }));
  }

  function addArticle(event) {
    event.preventDefault();
    setArticles((currentArticles) => [
      ...currentArticles,
      {
        ...form,
        id: crypto.randomUUID(),
        name: form.name.trim(),
        price: Number(form.price),
        description: form.description.trim(),
      },
    ]);
    setForm({ name: '', category: 'Informatique', price: '', description: '' });
    setIsAddingArticle(false);
  }

  if (selectedArticle) {
    return (
      <section className="rounded-xl border border-slate-200 bg-white p-8 shadow-sm">
        <button
          type="button"
          className="mb-6 text-blue-700 hover:underline"
          onClick={() => setSelectedArticle(null)}
        >
          &larr; Retour au catalogue
        </button>
        <p className="mb-2 text-sm font-semibold uppercase text-emerald-700">
          {selectedArticle.category}
        </p>
        <h1 className="mb-4 text-3xl font-bold text-slate-900">
          {selectedArticle.name}
        </h1>
        <p className="mb-4 text-slate-700">
          {formatPrice(selectedArticle.price)}
        </p>
        {selectedArticle.description && (
          <p className="whitespace-pre-wrap text-slate-600">
            {selectedArticle.description}
          </p>
        )}
      </section>
    );
  }

  if (isAddingArticle) {
    return (
      <section className="mx-auto max-w-md rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <h1 className="mb-6 text-2xl font-bold text-slate-900">
          Ajouter un nouvel article
        </h1>
        <form className="grid gap-4" onSubmit={addArticle}>
          <label className="grid gap-1">
            <span className="font-medium">Nom de l’article</span>
            <input
              className="rounded-md border border-slate-300 px-3 py-2"
              name="name"
              value={form.name}
              onChange={updateForm}
              required
            />
          </label>
          <label className="grid gap-1">
            <span className="font-medium">Catégorie</span>
            <select
              className="rounded-md border border-slate-300 bg-white px-3 py-2"
              name="category"
              value={form.category}
              onChange={updateForm}
            >
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </label>
          <label className="grid gap-1">
            <span className="font-medium">Prix (en FCFA)</span>
            <input
              className="rounded-md border border-slate-300 px-3 py-2"
              name="price"
              type="number"
              min="0"
              step="1"
              placeholder="Ex : 15000"
              value={form.price}
              onChange={updateForm}
              required
            />
          </label>
          <label className="grid gap-1">
            <span className="font-medium">Description</span>
            <textarea
              className="rounded-md border border-slate-300 px-3 py-2"
              name="description"
              rows="4"
              placeholder="Caractéristiques principales..."
              value={form.description}
              onChange={updateForm}
              required
            />
          </label>
          <div className="flex justify-end gap-3">
            <button
              type="button"
              className="rounded-lg px-4 py-2 text-slate-700 hover:bg-slate-100"
              onClick={() => setIsAddingArticle(false)}
            >
              Annuler
            </button>
            <button
              type="submit"
              className="rounded-lg bg-emerald-600 px-4 py-2 font-semibold text-white hover:bg-emerald-700"
            >
              Enregistrer l’article
            </button>
          </div>
        </form>
      </section>
    );
  }

  return (
    <section>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-3xl font-bold text-slate-900">Notre Catalogue</h1>
        <button
          type="button"
          className="rounded-lg bg-emerald-600 px-4 py-2 font-semibold text-white hover:bg-emerald-700"
          onClick={() => setIsAddingArticle(true)}
        >
          + Nouvel article
        </button>
      </div>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {articles.map((article) => (
          <li
            key={article.id}
            className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <p className="mb-2 text-xs font-semibold uppercase text-emerald-700">
              {article.category}
            </p>
            <h2 className="mb-2 text-lg font-bold text-slate-900">
              {article.name}
            </h2>
            <p className="mb-4 text-sm text-slate-600">
              {formatPrice(article.price)}
            </p>
            <button
              type="button"
              className="w-full rounded-lg bg-slate-900 px-4 py-2 font-semibold text-white hover:bg-slate-800"
              onClick={() => setSelectedArticle(article)}
            >
              Voir les détails
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
