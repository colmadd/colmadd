/** Home Drive Mechanics offerings shown on Colmad Services (official mobile partner). */
export const BOOKING_WAYS = [
  {
    id: "mobile",
    title: "Mobile service",
    text: "Your mechanic comes to your home, office or wherever the car is parked. Ideal when you cannot leave the vehicle.",
    meta: "Free call-out on jobs over R1,500",
  },
  {
    id: "workshop",
    title: "Workshop drop-off",
    text: "Bring the car to Colmad Auto in Killarney Gardens — lifts, diagnostics and German-engine expertise on site.",
    meta: "43 Mansell Rd, Killarney Gardens",
  },
  {
    id: "fetch",
    title: "Fetch & return",
    text: "We collect your car, service it at the workshop or on-site, and bring it back. Quoted by distance.",
    meta: "Maximum convenience",
  },
] as const

export const MOBILE_SERVICE_OFFERS = [
  {
    icon: "wrench",
    title: "Minor & major service",
    text: "Oil, filters, plugs, fluids and a full inspection. Supply your kit or we source it.",
    price: "From R750 labour",
  },
  {
    icon: "brake",
    title: "Brake fitting",
    text: "Pads, discs, calipers and brake fluid — fitted at your driveway.",
    price: "R750/hr · typical ±2 hrs",
  },
  {
    icon: "gauge",
    title: "Suspension & control arms",
    text: "Shocks, struts, control arms, tie rods, ball joints and CV joints — no workshop trip needed.",
    price: "From R600 labour",
  },
  {
    icon: "clipboard",
    title: "Pre-trip safety check",
    text: "Battery, brakes, suspension, tyres, fluids and lights checked before you drive.",
    price: "R450 inspection",
  },
  {
    icon: "scan",
    title: "Diagnostics & battery",
    text: "Warning-light scan with an honest report. FREE for BMW, Merc, Audi, VW & Mini at Killarney Gardens; mobile scan from R500 + call-out.",
    price: "R500 scan · free in workshop*",
  },
  {
    icon: "paint",
    title: "Same-day panel beating",
    text: "Dents, scratches and bumper repairs at Killarney Gardens — fetch & return available.",
    price: "Quoted per job",
  },
  {
    icon: "align",
    title: "Mobile tyre replacement",
    text: "Puncture or flat? Fitted on the spot. Emergency second-hand tyres with a 2-week guarantee.",
    price: "Call-out from R350",
  },
  {
    icon: "zap",
    title: "24-hour emergency",
    text: "Won’t start or stuck roadside? The 24-hour line is answered via Colmad Auto workshop.",
    price: "084 419 5749",
    emergency: true,
  },
] as const
