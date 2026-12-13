import Link from "next/link";

export default function NotFound() {
  return (
    <section className="phero">
      <div className="wrap" style={{ textAlign: "center", paddingBlock: 40 }}>
        <div className="eyebrow">Page not found</div>
        <h1 style={{ marginTop: 16 }}>
          This page took a <b className="r">wrong turn.</b>
        </h1>
        <p className="lead" style={{ margin: "18px auto 0" }}>
          The page you are looking for does not exist or has moved.
        </p>
        <div className="btns" style={{ justifyContent: "center", marginTop: 28 }}>
          <Link href="/" className="btn btn-red">
            Back to home →
          </Link>
          <Link href="/contact" className="btn btn-out">
            Contact us
          </Link>
        </div>
      </div>
    </section>
  );
}
