export default function PageHeader({ title, children }) {
  return (
    <header className="border-b-2 border-rubber bg-chalk">
      <div className="mx-auto max-w-6xl px-5 pb-10 pt-12 sm:pt-16">
        <h1 className="text-5xl font-black uppercase sm:text-7xl">{title}</h1>
        {children && <p className="mt-4 max-w-2xl text-lg text-steel">{children}</p>}
      </div>
    </header>
  )
}
