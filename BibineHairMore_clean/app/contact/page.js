export const metadata = { title: "Contact – Bibine Hair and More" };
export default function Contact(){
  return (
    <div className="section py-16 max-w-2xl">
      <h1 className="text-4xl mb-6">Contact</h1>
      <form className="grid gap-4">
        <input className="card bg-transparent p-4" placeholder="Votre nom"/>
        <input className="card bg-transparent p-4" placeholder="Email"/>
        <textarea className="card bg-transparent p-4" placeholder="Message" rows={5}/>
        <button className="btn w-full">Envoyer</button>
      </form>
    </div>
  );
}
