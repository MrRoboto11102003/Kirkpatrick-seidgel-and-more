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
    num_bases = len(seq)
    radius = 5  # Radius of the circle

    # Create a figure and axis
    fig, ax = plt.subplots(figsize=(8, 8))

    # Plot bases in a circle
    for i, base in enumerate(seq):
        angle = 2 * np.pi * i / num_bases
        x = radius * np.cos(angle)
        y = radius * np.sin(angle)
        ax.text(x, y, base, ha="center", va="center", fontsize=12)

    # Plot base pairs with curved arcs
    for i, j in pairs:
        if j > i + 1:
            angle_i = 2 * np.pi * i / num_bases
            angle_j = 2 * np.pi * j / num_bases
            angle_center = (angle_i + angle_j) / 2
            x_center = radius * np.cos(angle_center)
            y_center = radius * np.sin(angle_center)
            start_angle = np.degrees(angle_i)
            end_angle = np.degrees(angle_j)
            arc = patches.Arc((0, 0), 2 * radius, 2 * radius, angle=0, theta1=start_angle, theta2=end_angle, color="blue")
            ax.add_patch(arc)

    # Customize plot
    ax.set_xlim(-radius * 1.1, radius * 1.1)
    ax.set_ylim(-radius * 1.1, radius * 1.1)
    ax.set_aspect('equal')
    ax.axis("off")  # Hide axes

    plt.title("RNA Secondary Structure")
    plt.show()

plot_rna_structure(content2, content)

