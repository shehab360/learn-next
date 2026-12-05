export default async function Stream({ id }) {

await new Promise(resolve => setTimeout(resolve, 5000));
  const res = await fetch(
    `https://jsonplaceholder.org/comments/${id}`
  );

  const details = await res.json();

  return <>
    <h2>{details.comment}</h2>
  </>


}