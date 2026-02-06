export function createSkeletonCard() {
  const col = document.createElement('div');
  col.className = "col-md-3 mb-4";

  col.innerHTML = `
    <div class="card h-100" aria-busy="true">
        <div class="skeleton-img bg-light"></div>
      <div class="card-body">
        <h5 class="placeholder-glow">
          <span class="placeholder col-6"></span>
        </h5>
        <p class="placeholder-glow">
          <span class="placeholder col-4"></span>
        </p>
        <div class="mt-auto d-flex justify-content-between">
          <span class="placeholder col-5"></span>
          <span class="placeholder col-2"></span>
        </div>
      </div>
    </div>
  `;
  return col;
}
