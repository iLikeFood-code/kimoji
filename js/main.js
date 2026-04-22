
document.addEventListener('DOMContentLoaded', () => {
  const stays = document.querySelector('#stayDays');
  const meals = document.querySelector('#mealCount');
  const plan = document.querySelector('#planType');
  const takeaway = document.querySelector('#takeMeals');
  const planPriceEl = document.querySelector('#summaryPlan');
  const mealPriceEl = document.querySelector('#summaryMeals');
  const totalEl = document.querySelector('#summaryTotal');
  const takeTotalEl = document.querySelector('#takeTotal');

  function updateOrder(){
    if(!stays || !meals || !plan || !totalEl) return;
    const days = Number(stays.value || 1);
    const mealCount = Number(meals.value || 0);
    let roomBase = 500 * days;
    let extraMeals = 0;
    let label = '基本住宿';
    if(plan.value === 'bundle'){
      roomBase = 629 * days;
      label = '健康住宿套餐';
    } else if(plan.value === 'upgrade'){
      label = '基本住宿＋健康餐加購';
      extraMeals = 129 * mealCount;
    }
    planPriceEl.textContent = `NT$ ${roomBase.toLocaleString()}`;
    mealPriceEl.textContent = `NT$ ${extraMeals.toLocaleString()}`;
    totalEl.textContent = `NT$ ${(roomBase + extraMeals).toLocaleString()}`;
    const planName = document.querySelector('#planName');
    if(planName) planName.textContent = label;
  }

  function updateTakeaway(){
    if(!takeaway || !takeTotalEl) return;
    const qty = Number(takeaway.value || 1);
    takeTotalEl.textContent = `NT$ ${(159 * qty).toLocaleString()}`;
  }

  [stays, meals, plan].forEach(el => el && el.addEventListener('input', updateOrder));
  takeaway && takeaway.addEventListener('input', updateTakeaway);
  updateOrder();
  updateTakeaway();

  const pills = document.querySelectorAll('[data-filter]');
  const items = document.querySelectorAll('[data-meal]');
  pills.forEach(btn => {
    btn.addEventListener('click', () => {
      pills.forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      const key = btn.dataset.filter;
      items.forEach(card => {
        card.style.display = (key === 'all' || card.dataset.meal.includes(key)) ? '' : 'none';
      });
    });
  });
});
