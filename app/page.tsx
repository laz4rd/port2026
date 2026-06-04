import Image from "next/image";
import GridBackground from "@/components/GridBackground";

export default function Home() {
  return (
    <GridBackground minHeight="100vh">
      <section className="flex h-screen flex-col items-center justify-center">
        <h1 className="font-heading text-8xl">
          <i>Wh <p className="font-body text-8xl leading-none">ere Innovat</p> ion</i>
          <br />
          Meets Me.
        </h1>

        <p className="font-body text-xl tracking-wide uppercase">
          Developer • Designer • Builder
        </p>
      </section>
    </GridBackground>
  );
}
