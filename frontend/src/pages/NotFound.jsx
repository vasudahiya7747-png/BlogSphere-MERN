import { Link } from "react-router-dom";
export default function NotFound(){return <div className="container-page flex min-h-[60vh] flex-col items-center justify-center text-center"><div className="text-8xl font-display text-orange">404</div><h1 className="mt-3 font-display text-4xl">Page not found</h1><Link to="/" className="btn-primary mt-6">Back home</Link></div>}
