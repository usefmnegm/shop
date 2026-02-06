export function initFilters({ parentSelector = 'body', products = [], onChange = ()=>{} } = {}){
  const parent = document.querySelector(parentSelector);
  if(!parent) return;

  // Create simple filter bar above product grid
  const bar = document.createElement('div');
  bar.className = 'filters-bar d-flex flex-column flex-md-row gap-2 align-items-start align-items-md-center mb-3';
  bar.innerHTML = `
    <div class="d-flex gap-2 align-items-center">
      <label class="form-label mb-0">Category</label>
      <select id="filter-category" class="form-select form-select-sm">
        <option value="">All</option>
      </select>
    </div>
    <div class="d-flex gap-2 align-items-center">
      <label class="form-label mb-0">Price</label>
      <input id="filter-min" type="number" class="form-control form-control-sm filter-number" placeholder="Min">
      <input id="filter-max" type="number" class="form-control form-control-sm filter-number" placeholder="Max">
    </div>
    <div class="ms-auto d-flex gap-2">
      <button id="filter-apply" class="btn btn-sm btn-primary">Apply</button>
      <button id="filter-reset" class="btn btn-sm btn-outline-secondary">Reset</button>
    </div>
  `;

  // insert bar before first child in parent
  parent.insertBefore(bar, parent.firstChild);

  const catSel = bar.querySelector('#filter-category');
  const minInp = bar.querySelector('#filter-min');
  const maxInp = bar.querySelector('#filter-max');
  const applyBtn = bar.querySelector('#filter-apply');
  const resetBtn = bar.querySelector('#filter-reset');

  // populate categories
  const cats = Array.from(new Set(products.map(p => p.category).filter(Boolean)));
  cats.forEach(c => {
    const opt = document.createElement('option');
    opt.value = c;
    opt.textContent = c;
    catSel.appendChild(opt);
  });

  function gather(){
    const filters = {};
    const cat = catSel.value;
    const min = parseFloat(minInp.value);
    const max = parseFloat(maxInp.value);
    if(cat) filters.category = cat;
    if(!Number.isNaN(min)) filters.min = min;
    if(!Number.isNaN(max)) filters.max = max;
    return filters;
  }

  function apply(){
    const f = gather();
    let out = products.slice();
    if(f.category) out = out.filter(p=>p.category === f.category);
    if(typeof f.min === 'number') out = out.filter(p=>p.price >= f.min);
    if(typeof f.max === 'number') out = out.filter(p=>p.price <= f.max);
    onChange(out);
  }

  applyBtn.addEventListener('click', apply);
  resetBtn.addEventListener('click', ()=>{
    catSel.value = '';
    minInp.value = '';
    maxInp.value = '';
    onChange(products.slice());
  });

  // return control functions
  return {
    apply,
    reset: () => { resetBtn.click(); }
  };
}
