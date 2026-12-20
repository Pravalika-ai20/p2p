"use client";
export default function ErrorPage({ reset }: { reset: () => void }) {
  return <div className="wrap"><p>Something went wrong. / ఏదో తప్పు జరిగింది. / कुछ गड़बड़ हुई।</p><button className="btn mt-4" onClick={reset}>↻</button></div>;
}
