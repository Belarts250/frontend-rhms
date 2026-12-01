"""Render the example readiness donut. Live charts render in the browser."""

from pathlib import Path

from matplotlib import pyplot as plt


def main():
    output = Path(__file__).resolve().parents[1] / "public" / "report-demo-readiness.svg"
    counts = [12, 7, 5]
    colors = ["#21456f", "#6a829f", "#496689"]
    fig, axis = plt.subplots(figsize=(2, 2), layout=None)
    axis.set_position([0, 0, 1, 1])
    axis.pie(
        counts, colors=colors, startangle=90, counterclock=False, radius=1.25,
        wedgeprops={"width": 0.175},
    )
    plt.rcParams["svg.hashsalt"] = "rca-demo-readiness"
    fig.savefig(output, transparent=True, metadata={"Date": None})
    plt.close(fig)


if __name__ == "__main__":
    main()
