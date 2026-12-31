import { scenes, drawMap } from '../coast.mjs';

export const getStaticPaths = () => Object.keys(scenes).map(view => ({ params: { view: "mapa/" + view } }));
export const GET = ({ params }) => new Response(drawMap(params.view.split("/")[1]), {
  headers: { 'Content-Type': 'image/svg+xml; charset=utf-8' }
});
