import Head from "next/head";
import Card from "../components/common/Card";
import Button from "../components/common/Button";

export default function Home() {
  return (
    <div>
      <Head>
        <title>ALX Listing App</title>
      </Head>
      <main className="p-6">
        <h1 className="text-2xl font-bold mb-4">ALX Listing App</h1>
        <Card
          title="Sample Property"
          description="A beautiful place to stay."
          image="/assets/sample.jpg"
        />
        <Button label="Book Now" />
      </main>
    </div>
  );
}
