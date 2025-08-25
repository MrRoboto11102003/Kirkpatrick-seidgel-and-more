import matplotlib.pyplot as plt
import matplotlib.patches as patches
import numpy as np
file_path = "temp.txt"

try:
    with open(file_path, "r") as file:
        content = file.readline().strip()
        content2 = file.readline().strip()
except FileNotFoundError:
    print(f"File not found: {file_path}")
except Exception as e:
    print(f"Error reading file: {e}")

def dot_bracket_to_pairs(ss_string):
    """
    Takes dot-bracket string and returns a list of paired base indices.
    """
    stack = []
    pairs = []
    for i, char in enumerate(ss_string):
        if char == "(":
            stack.append(i)
        elif char == ")":
            if stack:
                j = stack.pop()
                pairs.append((j, i))
    return pairs

def plot_rna_structure(seq, dot_bracket):
    pairs = dot_bracket_to_pairs(dot_bracket)

    # Create a figure and axis
    fig, ax = plt.subplots(figsize=(8, 4))

   # Plot bases
    for i, base in enumerate(seq):
        x = i
        y = 0
        ax.text(x, y, base, ha="center", va="center", fontsize=12)

    # Plot base pairs with arcs
    for i, j in pairs:
        x1, y1 = i, 0
        x2, y2 = j, 0
        angle = np.pi / 2  # Angle of the arc
        if j > i + 1:
            # If there are bases between the paired ones, draw an arc
            x_center = (x1 + x2) / 2
            y_center = 0.5
            radius = abs(x2 - x_center)  # Radius of the arc
            start_angle = 0
            end_angle = 180
            arc = patches.Arc((x_center, y_center), radius * 2, radius * 2, angle=0, theta1=start_angle, theta2=end_angle, color="blue")
            ax.add_patch(arc)
    # Customize plot
    ax.set_xlim(-1, len(seq))
    ax.set_ylim(-1, len(seq))
    ax.axis("off")  # Hide axes

    plt.title("RNA Secondary Structure")
    plt.show()

plot_rna_structure(content2, content)

