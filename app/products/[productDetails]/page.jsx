import { Suspense } from "react";
import Stream from "./stream";

export default async function ProductDetails({ params }) {

  const { productDetails } = await params;

  return <>
      <h1>product Details</h1>

<Suspense fallback={<p>Loading Product...</p>}>
  <Stream id={productDetails} />
</Suspense>

  </>


}