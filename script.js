const ctx = document.getElementById('monopolyChart').getContext('2d');

const monopolyChart = new Chart(ctx, {
  type: 'line',
  data: {
    labels: ['0', 'Q1', 'Q2', 'Qmax', 'Q4', 'Q5'],
    datasets: [
      {
        label: 'Permintaan',
        data: [120, 110, 100, 90, 80, 70],
        borderColor: '#2ecc71',
        fill: false,
        tension: 0.4
      },
      {
        label: 'Hasil Sempingan (MR)',
        data: [120, 90, 60, 30, 10, 0],
        borderColor: '#e74c3c',
        fill: false,
        tension: 0.4
      },
      {
        label: 'Kos Sempingan (MC)',
        data: [20, 30, 50, 70, 90, 110],
        borderColor: '#3498db',
        fill: false,
        tension: 0.4
      },
      {
        label: 'Kos Purata (ATC)',
        data: [100, 95, 85, 75, 80, 90],
        borderColor: '#9b59b6',
        fill: false,
        tension: 0.4
      },
      {
        label: 'Harga Monopoli',
        data: [null, null, null, 90, 90, 90],
        borderColor: '#f1c40f',
        borderDash: [5, 5],
        fill: false
      }
    ]
  },
  options: {
    plugins: {
      title: {
        display: true,
        text: 'Rajah Keuntungan Monopoli'
      },
      legend: {
        position: 'bottom'
      }
    },
    scales: {
      x: {
        title: {
          display: true,
          text: 'Kuantiti'
        }
      },
      y: {
        title: {
          display: true,
          text: 'Harga / Kos / Hasil'
        },
        beginAtZero: true
      }
    }
  }
});
