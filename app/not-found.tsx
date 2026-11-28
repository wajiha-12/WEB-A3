import Button from "@/components/Button";

export default function NotFound() {
  return (
    <div>
      <p>/*furever logo*/</p>
      <h1>We could not find that page</h1>
      <p>The pet or page you are looking for may have moved or never existed.</p>
      <div>
        <Button href="/">Go home</Button>
        <Button href="/adopt" variant="secondary">Browse pets</Button>
      </div>
    </div>
  );
}
