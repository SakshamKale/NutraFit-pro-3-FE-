function lastUserMessage(messages = []) {
  for (let i = messages.length - 1; i >= 0; i -= 1) {
    if (messages[i]?.role === 'user' && messages[i].content) {
      return String(messages[i].content);
    }
  }
  return '';
}

function localDietReply(messages = []) {
  const text = lastUserMessage(messages).trim();
  const q = text.toLowerCase();

  if (!q) {
    return 'Ask me about calories, protein, workouts, or a meal idea and I will help you plan it.';
  }

  if (/calorie|kcal|macros?/.test(q)) {
    return [
      'A simple calorie starting point: body weight (kg) × 30 for maintenance, then −300 to −500 for fat loss or +200 to +300 to gain.',
      'Build each plate around 1 palm protein, 1 fist veggies, 1 cupped-hand carbs, and 1 thumb fats.',
      'If you share your weight and goal, I can tighten that range.',
    ].join(' ');
  }

  if (/protein/.test(q)) {
    return 'Aim for 1.6–2.2 g of protein per kg of body weight. Easy sources: eggs, Greek yogurt, paneer, dal, chicken, fish, tofu, and whey. Split it across 3–4 meals so each one has a clear protein anchor.';
  }

  if (/lose weight|weight loss|fat loss|cut/.test(q)) {
    return 'For fat loss: a 300–500 kcal daily deficit, 7–9k steps, 3 strength sessions a week, and protein at every meal. Keep 1–2 high-fiber carbs (oats, rice, roti, fruit) rather than cutting them out. Sleep 7+ hours so hunger hormones stay in check.';
  }

  if (/gain|bulk|muscle/.test(q)) {
    return 'For muscle gain: eat in a small surplus, hit protein 1.6–2.2 g/kg, and progressively overload compound lifts (squat, hinge, press, row) 3–4 days a week. Add a calorie-dense snack like banana + peanut butter or paneer paratha if you struggle to eat enough.';
  }

  if (/workout|exercise|gym|training/.test(q)) {
    return 'A solid weekly template: 3 full-body strength days (push, pull, legs) plus 2 light cardio/walk days. Example session: squat or lunge 3×8, push-up or press 3×8, row 3×10, plank 3×30s. Rest 60–90s between sets and add a little load or a rep each week.';
  }

  if (/breakfast/.test(q)) {
    return 'High-protein breakfast ideas: oats with milk and banana; 2–3 eggs with roti and veggies; Greek yogurt with fruit and nuts; or paneer bhurji with a slice of toast. Include protein + fiber so you stay full until lunch.';
  }

  if (/lunch|dinner|meal|diet|eat|food|recipe/.test(q)) {
    return 'Build meals as protein + veg + carb + fat. Example lunch: dal, rice, salad, and curd. Example dinner: grilled paneer or chicken, mixed vegetables, and a small roti. Drink water with meals and stop at comfortable fullness, not stuffed.';
  }

  if (/water|hydrat/.test(q)) {
    return 'A practical hydration target is about 30–35 ml per kg of body weight, more if you train or it is hot. Keep a bottle nearby and add a pinch of salt plus citrus if you sweat heavily.';
  }

  return `Here is a practical NutraFit take on "${text}": keep protein high, vegetables on every plate, and training consistent. Tell me your goal (fat loss, muscle, or energy), your weight, and whether you are vegetarian, and I will give you a one-day meal and workout plan.`;
}

module.exports = { localDietReply };
