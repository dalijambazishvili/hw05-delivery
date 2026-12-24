// delivery.jsითვლის მიტანის საფასურს და საბოლოო გადასახდელ თანხას.
// Rules წევრებისთვის ან 50 ლარის და მეტის შეკვეთაზე უფასოა,  სხვა შემთხვევაში 3 + 0.5 * distanceKm.

// data
const orderTotal =42;
const distanceKm= 6;
const isMember = false;

// calculation
const baseFee = 3;
const perKmFee = 0.5;
const freeOrderThreshold = 50;
const standardFee = baseFee + distanceKm * perKmFee;

// decision
let isFreeDelivery = false;
let deliveryFee = standardFee;

if (isMember || orderTotal >= freeOrderThreshold) {
  isFreeDelivery = true;
  deliveryFee = 0;
} else {
  isFreeDelivery = false;
  deliveryFee = standardFee;
}

// result
const finalTotal = orderTotal +deliveryFee;
const message = isFreeDelivery

  ? `Order (${orderTotal} ${distanceKm} km): free delivery total to pay ${finalTotal.toFixed(2)}`
  : `Order (${orderTotal} ${distanceKm} km): delivery fee ${deliveryFee.toFixed(2)} total to pay ${finalTotal.toFixed(2)}`;

console.log(message);
