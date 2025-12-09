# The Symmetry Group of a Regular Tetrahedron

![Banner](The_Symmetry_of_a_Tetrahedron.png)

An interactive web presentation proving that the symmetry group of a regular tetrahedron is isomorphic to S₄, the symmetric group on 4 elements.

**Live Demo:** [https://nrs-projects.humboldt.edu/~csr53/tetra/hedron.html](https://nrs-projects.humboldt.edu/~csr53/tetra/hedron.html)

## Overview

This project explores the connection between geometric symmetry and abstract algebra through an interactive visualization and mathematical proof. Starting from Plato's philosophical observations about "sameness and difference," we demonstrate that the 24 symmetries of a regular tetrahedron form a group structure identical to S₄.

## Features

### Interactive 3D Visualization
- Real-time manipulation of a tetrahedron using Three.js
- All 24 symmetry operations (rotations and reflections)
- Visual verification of group composition via the Cayley table

### Mathematical Proof
- Complete enumeration of rotational symmetries (A₄)
- Demonstration that adding reflections generates full S₄
- Detailed explanation of 4-cycles as rotoreflections

### Real-World Applications
- **Computational Geometry:** Tetrahedral mesh structures in 3D modeling
- **Chemistry:** Tetrahedral carbon bonding
- **Deep Learning:** Neural collapse to simplex ETF
- **Galois Theory:** Polynomial solvability and the last solvable symmetric group

### Complete Cayley Table
- Full 24×24 composition table showing all 576 group operations
- Interactive validation using the 3D visualization

## Technologies Used

- **Three.js** - 3D graphics and tetrahedron rendering
- **JavaScript** - Symmetry transformations and interactive controls
- **HTML5/CSS3** - Responsive design with vintage typography

## Mathematical Content

### Core Theorem
**G_T ≅ S₄**: The symmetry group of a regular tetrahedron is isomorphic to the symmetric group on 4 elements.

### Proof Structure
1. **Part 1:** Show that rotations form A₄ (alternating group)
   - Identity: 1 element
   - Corner rotations: 8 elements (3-cycles)
   - Edge rotations: 3 elements (products of transpositions)
   - Total: 12 elements = |A₄|

2. **Part 2:** Show that adding reflections generates all of S₄
   - Reflections are odd permutations (transpositions)
   - A₄ + any odd permutation generates S₄
   - Total: 24 elements = |S₄|

### Key Definitions
- **Group:** Set with associative binary operation, identity, and inverses
- **Isomorphism:** Structure-preserving bijection between groups
- **Symmetric Group S_n:** All permutations of n elements under composition
- **Alternating Group A_n:** Even permutations (half of S_n)

### Viewing the Cayley Table
Open `cayley_full.html` to see the complete 24×24 composition table.

## Educational Use

This project was created as a final presentation for Abstract Algebra (MATH 442) at California State Polytechnic University, Humboldt. It's designed to be:

- **Accessible:** 
- **Interactive:**
- **Comprehensive:**

Feel free to use this as a resource or learning tool.

## Validating the Cayley Table

The interactive visualization allows you to verify Cayley table entries:

**Example:** To verify (12) ∘ (123) = (13):
1. Click **Reset**
2. Click **(123)** (apply second transformation first)
3. Click **(12)** (apply first transformation second)
4. Observe vertex positions
5. Click **Reset** and then **(13)**
6. Compare - they should match

## References

- **Judson, T.W.** (2022). *Abstract Algebra: Theory and Applications*
- **Plato** (circa 380 BCE). *Republic*, Book VII
- **Coxeter, H.S.M.** (1973). *Regular Polytopes*
- **Papyan, et al.** (2020). "Prevalence of neural collapse during deep learning training"
- **Galois, É.** (1846). *Mémoire sur les conditions de résolubilité des équations par radicaux*

## Author

**Courtney Rowe**  
California State Polytechnic University, Humboldt  
Abstract Algebra Final Presentation (Fall 2024)

## License

This project is open source and available for educational use.

## Acknowledgments

- Dr. Evans for excellent instruction in Abstract Algebra
- Fellow students for valuable feedback and testing

---

*"For we see the same thing both as one, and as an unlimited multiplicity, at the same time."* — Plato, Republic, Book VII
