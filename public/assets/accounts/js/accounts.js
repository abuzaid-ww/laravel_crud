$(document).ready(function () {
  function renderDebitCreditChart() {
    const chartContainer = document.querySelector("#debit-credit-chart");

    if (!chartContainer || typeof d3 === "undefined") return;

    const data = [
      { day: "Sat", debit: 1080, credit: 780 },
      { day: "Sun", debit: 1200, credit: 720 },
      { day: "Mon", debit: 900, credit: 850 },
      { day: "Tue", debit: 1350, credit: 650 },
      { day: "Wed", debit: 800, credit: 920 },
      { day: "Thu", debit: 1100, credit: 700 },
      { day: "Fri", debit: 1130, credit: 800 },
    ];

    const width = chartContainer.clientWidth;
    const screenWidth = window.innerWidth;

    if (!width) return;

    const height = screenWidth >= 1341 ? 263 : screenWidth >= 767 ? 205 : 178;

    const margin = {
      top: 15,
      right: 0,
      bottom: 35,
      left: 0,
    };

    const chartWidth = width - margin.left - margin.right;
    const chartHeight = height - margin.top - margin.bottom;

    d3.select(chartContainer).selectAll("*").remove();

    const svg = d3.select(chartContainer).append("svg").attr("viewBox", `0 0 ${width} ${height}`).attr("width", "100%").attr("height", height);

    const chart = svg.append("g").attr("transform", `translate(${margin.left},${margin.top})`);

    // Responsive bar sizes based on screen width
    let barWidth;
    let barGap;

    if (screenWidth >= 1440) {
      barWidth = 30;
      barGap = 10;
    } else if (screenWidth >= 1024) {
      barWidth = 20;
      barGap = 8;
    } else if (screenWidth <= 576) {
      barWidth = 10;
      barGap = 5;
    } else {
      const ratio = (screenWidth - 275) / (1024 - 275);

      barWidth = 10 + ratio * 10;
      barGap = 5 + ratio * 3;
    }

    // Dynamic spacing between day groups
    const groupWidth = (chartWidth - (barWidth * 2 + barGap)) / (data.length - 1);

    const maxValue = d3.max(data, (d) => Math.max(d.debit, d.credit));

    // Y scale
    const yScale = d3.scaleLinear().domain([0, maxValue]).range([chartHeight, 0]);

    // radius or bar
    const barRadius = screenWidth >= 1440 ? 10 : screenWidth >= 768 ? 7 : 4;

    // fontsize of days
    const dayFontSize = screenWidth >= 1440 ? "14px" : "12px";

    // Debit bars
    chart
      .selectAll(".debit-bar")
      .data(data)
      .enter()
      .append("rect")
      .attr("class", "debit-bar")
      .attr("x", (d, i) => i * groupWidth)
      .attr("y", (d) => yScale(d.debit))
      .attr("width", barWidth)
      .attr("height", (d) => chartHeight - yScale(d.debit))
      .attr("rx", barRadius)
      .attr("fill", "#1A16F3")
      .on("mouseover touchstart click", function (event, d) {
        const tooltip = d3.select("#chart-tooltip");

        const rect = this.getBoundingClientRect();

        tooltip
          .style("display", "block")
          .text("$" + d.debit.toLocaleString("en-US"))
          .style("left", rect.left + rect.width / 2 + "px")
          .style("top", rect.top - 40 + "px");
      })
      .on("mouseout", function () {
        d3.select("#chart-tooltip").style("display", "none");
      });

    // Credit bars
    chart
      .selectAll(".credit-bar")
      .data(data)
      .enter()
      .append("rect")
      .attr("class", "credit-bar")
      .attr("x", (d, i) => i * groupWidth + barWidth + barGap)
      .attr("y", (d) => yScale(d.credit))
      .attr("width", barWidth)
      .attr("height", (d) => chartHeight - yScale(d.credit))
      .attr("rx", barRadius)
      .attr("fill", "#FCAA0B")
      .on("mouseover touchstart click", function (event, d) {
        const tooltip = d3.select("#chart-tooltip");

        const rect = this.getBoundingClientRect();

        tooltip
          .style("display", "block")
          .text("$" + d.credit.toLocaleString("en-US"))
          .style("left", rect.left + rect.width / 2 + "px")
          .style("top", rect.top - 40 + "px");
      })
      .on("mouseout", function () {
        d3.select("#chart-tooltip").style("display", "none");
      });

    // Day labels
    chart
      .selectAll(".day-label")
      .data(data)
      .enter()
      .append("text")
      .attr("class", "day-label")
      .attr("x", (d, i) => i * groupWidth + barWidth + barGap / 2)
      .attr("y", chartHeight + 25)
      .attr("text-anchor", "middle")
      .attr("fill", "#718EBF")
      .attr("font-size", dayFontSize)
      .text((d) => d.day);

    // Maintain checkbox states after chart rerender
    chart.selectAll(".debit-bar").style("display", $("#toggle-debit").prop("checked") ? null : "none");

    chart.selectAll(".credit-bar").style("display", $("#toggle-credit").prop("checked") ? null : "none");

    //   updating value
    const totalDebit = d3.sum(data, (d) => d.debit);
    const totalCredit = d3.sum(data, (d) => d.credit);

    $("#t-debit").text("$" + totalDebit.toLocaleString("en-US"));

    $("#t-credit").text("$" + totalCredit.toLocaleString("en-US"));
  }

  // Toggle debit and credit bars
  $("#toggle-debit").on("change", function () {
    d3.selectAll("#debit-credit-chart .debit-bar").style("display", this.checked ? null : "none");
  });

  $("#toggle-credit").on("change", function () {
    d3.selectAll("#debit-credit-chart .credit-bar").style("display", this.checked ? null : "none");
  });

  renderDebitCreditChart();

  // Hide tooltip on scroll or outside click/touch
  $(window).on("scroll", () => $("#chart-tooltip").hide());

  $(document).on("click touchstart", function (e) {
    if (!$(e.target).closest("#debit-credit-chart rect").length) {
      $("#chart-tooltip").hide();
    }
  });

  // Resize chart
  let resizeTimer;

  $(window).on("resize", function () {
    clearTimeout(resizeTimer);

    resizeTimer = setTimeout(function () {
      renderDebitCreditChart();
    }, 150);
  });

  // Sidebar toggle
  $("#openSideBar").on("click", function () {
    $(".accounts-sidebar, .sidebar-overlay, #closeSideBar").addClass("show");
    $("body").css("overflow", "hidden");
  });

  $("#closeSideBar, .sidebar-overlay").on("click", function () {
    $(".accounts-sidebar, .sidebar-overlay, #closeSideBar").removeClass("show");
    $("body").css("overflow", "");
  });

  $(document).on("keydown", function (e) {
    if (e.key === "Escape") {
      $(".accounts-sidebar, .sidebar-overlay, #closeSideBar").removeClass("show");
      $("body").css("overflow", "");
    }
  });
});
