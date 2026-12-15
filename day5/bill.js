
export function billText(d) {
  let o = "";
  let t = 0;

  for (let i = 0; i < d.length; i++) {
    t = t + d[i].price * d[i].qty;
    o = o + d[i].item + ": " + d[i].price * d[i].qty + "\n";
  }

  if (t > 1000) {
    t = t - t * 0.1;
  }

  o = o + "Total: " + t;
  return o;
}
