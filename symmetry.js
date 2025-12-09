// symmetry.js - Pure Geometric Transformation Approach
// S₄ Symmetry Group Visualization for Abstract Algebra

// Configuration
const CONFIG = {
    animationDuration: 1500,
    vertexRadius: 0.08,
    edgeRadius: 0.025,
    labelScale: 0.07,
    tetraScale: 1.5
};

// Global State
let scene, camera, renderer, controls, tetrahedronGroup;
let isAnimating = false;

// Vertex colors - all black for vintage B&W aesthetic
const VERTEX_COLORS = {
    1: 0x000000, // Black
    2: 0x000000, // Black
    3: 0x000000, // Black
    4: 0x000000  // Black
};

// Initial vertex positions - these are the REFERENCE positions, never change
const VERTICES_REFERENCE = {
    1: new THREE.Vector3(1, 1, 1),
    2: new THREE.Vector3(-1, -1, 1),
    3: new THREE.Vector3(-1, 1, -1),
    4: new THREE.Vector3(1, -1, -1)
};

// Current vertex positions after transformations
let currentVertices = {};

function resetVertices() {
    currentVertices = {};
    for (const label in VERTICES_REFERENCE) {
        currentVertices[label] = VERTICES_REFERENCE[label].clone();
    }
}

// ========================================
// SCENE SETUP
// ========================================

function init() {
    const container = document.getElementById('canvas-container');
    const width = container.clientWidth;
    const height = container.clientHeight || 600;
    
    scene = new THREE.Scene();
    scene.background = new THREE.Color(0xe8e8e8);
    
    camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 1000);
    camera.position.set(4, 4, 5);
    
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(window.devicePixelRatio);
    container.appendChild(renderer.domElement);
    
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);
    
    const directionalLight1 = new THREE.DirectionalLight(0xffffff, 0.8);
    directionalLight1.position.set(5, 5, 5);
    scene.add(directionalLight1);
    
    const directionalLight2 = new THREE.DirectionalLight(0xffffff, 0.4);
    directionalLight2.position.set(-5, -5, -5);
    scene.add(directionalLight2);
    
    controls = new THREE.OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.minDistance = 3;
    controls.maxDistance = 15;
    controls.enableRotate = true;
    controls.enablePan = false;
    controls.rotateSpeed = 1.0;
    controls.touches = {
        ONE: THREE.TOUCH.ROTATE,
        TWO: THREE.TOUCH.DOLLY_PAN
    };
    
    resetVertices();
    tetrahedronGroup = createTetrahedron();
    scene.add(tetrahedronGroup);
    
    setupButtons();
    animate();
    
    window.addEventListener('resize', onWindowResize, false);
}

function onWindowResize() {
    const container = document.getElementById('canvas-container');
    const width = container.clientWidth;
    const height = container.clientHeight || 600;
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height);
}

function animate() {
    requestAnimationFrame(animate);
    controls.update();
    renderer.render(scene, camera);
}

// ========================================
// TETRAHEDRON CREATION
// ========================================

function createTetrahedron() {
    const group = new THREE.Group();
    group.scale.set(CONFIG.tetraScale, CONFIG.tetraScale, CONFIG.tetraScale);
    
    // Create vertices
    for (const label in VERTICES_REFERENCE) {
        const pos = currentVertices[label];
        
        // Sphere
        const sphereGeometry = new THREE.SphereGeometry(CONFIG.vertexRadius, 32, 32);
        const sphereMaterial = new THREE.MeshPhongMaterial({
            color: VERTEX_COLORS[label],
            shininess: 100,
            specular: 0x444444
        });
        const sphere = new THREE.Mesh(sphereGeometry, sphereMaterial);
        sphere.position.copy(pos);
        sphere.userData = { type: 'vertex', label: label };
        group.add(sphere);
        
        // Label sprite
        const sprite = createLabelSprite(label);
        sprite.position.copy(pos);
        sprite.userData = { type: 'label', parentLabel: label };
        group.add(sprite);
    }
    
    // Create edges
    const edges = [
        [1, 2], [1, 3], [1, 4],
        [2, 3], [2, 4], [3, 4]
    ];
    
    const edgeMaterial = new THREE.MeshBasicMaterial({ 
        color: 0x666666,
        transparent: true,
        opacity: 0.5
    });
    
    edges.forEach(([i, j]) => {
        const v1 = currentVertices[i];
        const v2 = currentVertices[j];
        
        const direction = new THREE.Vector3().subVectors(v2, v1);
        const length = direction.length();
        
        const geometry = new THREE.CylinderGeometry(
            CONFIG.edgeRadius, 
            CONFIG.edgeRadius, 
            length, 
            8
        );
        const cylinder = new THREE.Mesh(geometry, edgeMaterial);
        
        cylinder.position.copy(v1).add(v2).multiplyScalar(0.5);
        cylinder.quaternion.setFromUnitVectors(
            new THREE.Vector3(0, 1, 0),
            direction.normalize()
        );
        
        cylinder.userData = { 
            type: 'edge',
            v1: i,
            v2: j,
            originalLength: length
        };
        group.add(cylinder);
    });
    
    return group;
}

function createLabelSprite(label) {
    const canvas = document.createElement('canvas');
    const context = canvas.getContext('2d');
    canvas.width = 256;
    canvas.height = 256;
    
    context.fillStyle = '#ffffff';
    context.beginPath();
    context.arc(128, 128, 100, 0, Math.PI * 2);
    context.fill();
    
    context.strokeStyle = '#000000';
    context.lineWidth = 8;
    context.beginPath();
    context.arc(128, 128, 100, 0, Math.PI * 2);
    context.stroke();
    
    context.fillStyle = '#000000';
    context.font = 'Bold 120px Arial';
    context.textAlign = 'center';
    context.textBaseline = 'middle';
    context.fillText(label, 128, 128);
    
    const texture = new THREE.CanvasTexture(canvas);
    const spriteMaterial = new THREE.SpriteMaterial({ 
        map: texture,
        sizeAttenuation: false,
        depthTest: false,
        depthWrite: false
    });
    const sprite = new THREE.Sprite(spriteMaterial);
    sprite.scale.set(CONFIG.labelScale, CONFIG.labelScale, 1);
    sprite.renderOrder = 999;
    
    return sprite;
}

// ========================================
// TRANSFORMATION MATRICES
// ========================================

function getRotationMatrix(axis, angleDeg) {
    const angle = THREE.MathUtils.degToRad(angleDeg);
    const matrix = new THREE.Matrix4();
    matrix.makeRotationAxis(axis.clone().normalize(), angle);
    return matrix;
}

function getReflectionMatrix(normal) {
    const n = normal.clone().normalize();
    const matrix = new THREE.Matrix4();
    matrix.set(
        1 - 2*n.x*n.x, -2*n.x*n.y, -2*n.x*n.z, 0,
        -2*n.y*n.x, 1 - 2*n.y*n.y, -2*n.y*n.z, 0,
        -2*n.z*n.x, -2*n.z*n.y, 1 - 2*n.z*n.z, 0,
        0, 0, 0, 1
    );
    return matrix;
}

// Initialize all symmetry matrices
const SYMMETRIES = {};

function initializeSymmetries() {
    // Use CURRENT vertex positions as axes
    const v1 = currentVertices[1].clone();
    const v2 = currentVertices[2].clone();
    const v3 = currentVertices[3].clone();
    const v4 = currentVertices[4].clone();
    
    // Identity
    SYMMETRIES['(1)'] = { matrix: new THREE.Matrix4(), type: 'identity' };
    
    // 3-Cycles (rotations around vertices)
    // (234) rotates around vertex 1 axis
    SYMMETRIES['(234)'] = { matrix: getRotationMatrix(v1, 120), type: '3-cycle' };
    SYMMETRIES['(243)'] = { matrix: getRotationMatrix(v1, -120), type: '3-cycle' };
    
    // (134) rotates around vertex 2 axis  
    SYMMETRIES['(134)'] = { matrix: getRotationMatrix(v2, 120), type: '3-cycle' };
    SYMMETRIES['(143)'] = { matrix: getRotationMatrix(v2, -120), type: '3-cycle' };
    
    // (124) rotates around vertex 3 axis
    SYMMETRIES['(124)'] = { matrix: getRotationMatrix(v3, 120), type: '3-cycle' };
    SYMMETRIES['(142)'] = { matrix: getRotationMatrix(v3, -120), type: '3-cycle' };
    
    // (123) rotates around vertex 4 axis
    SYMMETRIES['(123)'] = { matrix: getRotationMatrix(v4, 120), type: '3-cycle' };
    SYMMETRIES['(132)'] = { matrix: getRotationMatrix(v4, -120), type: '3-cycle' };
    
    // Double transpositions (180° rotations around edge midpoints)
    const edge12 = new THREE.Vector3().addVectors(v1, v2).normalize();
    const edge13 = new THREE.Vector3().addVectors(v1, v3).normalize();
    const edge14 = new THREE.Vector3().addVectors(v1, v4).normalize();
    
    SYMMETRIES['(12)(34)'] = { matrix: getRotationMatrix(edge12, 180), type: 'double-transposition' };
    SYMMETRIES['(13)(24)'] = { matrix: getRotationMatrix(edge13, 180), type: 'double-transposition' };
    SYMMETRIES['(14)(23)'] = { matrix: getRotationMatrix(edge14, 180), type: 'double-transposition' };
    
    // Transpositions (reflections through planes)
    SYMMETRIES['(12)'] = { matrix: getReflectionMatrix(new THREE.Vector3().subVectors(v1, v2)), type: 'transposition' };
    SYMMETRIES['(13)'] = { matrix: getReflectionMatrix(new THREE.Vector3().subVectors(v1, v3)), type: 'transposition' };
    SYMMETRIES['(14)'] = { matrix: getReflectionMatrix(new THREE.Vector3().subVectors(v1, v4)), type: 'transposition' };
    SYMMETRIES['(23)'] = { matrix: getReflectionMatrix(new THREE.Vector3().subVectors(v2, v3)), type: 'transposition' };
    SYMMETRIES['(24)'] = { matrix: getReflectionMatrix(new THREE.Vector3().subVectors(v2, v4)), type: 'transposition' };
    SYMMETRIES['(34)'] = { matrix: getReflectionMatrix(new THREE.Vector3().subVectors(v3, v4)), type: 'transposition' };
    
    // 4-Cycles (rotoreflections - compositions of transposition and 3-cycle)
    SYMMETRIES['(1234)'] = { matrix: new THREE.Matrix4().multiplyMatrices(SYMMETRIES['(14)'].matrix, SYMMETRIES['(123)'].matrix), type: '4-cycle' };
    SYMMETRIES['(1243)'] = { matrix: new THREE.Matrix4().multiplyMatrices(SYMMETRIES['(13)'].matrix, SYMMETRIES['(124)'].matrix), type: '4-cycle' };
    SYMMETRIES['(1324)'] = { matrix: new THREE.Matrix4().multiplyMatrices(SYMMETRIES['(14)'].matrix, SYMMETRIES['(132)'].matrix), type: '4-cycle' };
    SYMMETRIES['(1342)'] = { matrix: new THREE.Matrix4().multiplyMatrices(SYMMETRIES['(12)'].matrix, SYMMETRIES['(134)'].matrix), type: '4-cycle' };
    SYMMETRIES['(1423)'] = { matrix: new THREE.Matrix4().multiplyMatrices(SYMMETRIES['(13)'].matrix, SYMMETRIES['(142)'].matrix), type: '4-cycle' };
    SYMMETRIES['(1432)'] = { matrix: new THREE.Matrix4().multiplyMatrices(SYMMETRIES['(12)'].matrix, SYMMETRIES['(143)'].matrix), type: '4-cycle' };
}

// ========================================
// ANIMATION
// ========================================

function animateTransformation(permStr, matrix) {
    if (isAnimating) return;
    
    isAnimating = true;
    controls.enabled = false;
    document.querySelector('.controls-area').classList.add('controls-disabled');
    
    const startTime = performance.now();
    const startPositions = {};
    const endPositions = {};
    
    // Store start positions and calculate end positions
    for (const label in currentVertices) {
        startPositions[label] = currentVertices[label].clone();
        endPositions[label] = currentVertices[label].clone().applyMatrix4(matrix);
    }
    
    function tick(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(1, elapsed / CONFIG.animationDuration);
        const t = progress * progress * (3 - 2 * progress);
        
        // Update all objects
        tetrahedronGroup.children.forEach(obj => {
            if (obj.userData.type === 'vertex') {
                const label = obj.userData.label;
                obj.position.lerpVectors(startPositions[label], endPositions[label], t);
                currentVertices[label].copy(obj.position);
            } else if (obj.userData.type === 'label') {
                const parentLabel = obj.userData.parentLabel;
                obj.position.copy(currentVertices[parentLabel]);
            } else if (obj.userData.type === 'edge') {
                const v1 = currentVertices[obj.userData.v1];
                const v2 = currentVertices[obj.userData.v2];
                
                const direction = new THREE.Vector3().subVectors(v2, v1);
                const currentLength = direction.length();
                
                // Get the initial reference length between these two vertex positions
                const refV1 = VERTICES_REFERENCE[obj.userData.v1];
                const refV2 = VERTICES_REFERENCE[obj.userData.v2];
                const refLength = new THREE.Vector3().subVectors(refV2, refV1).length();
                
                obj.position.copy(new THREE.Vector3().addVectors(v1, v2).multiplyScalar(0.5));
                obj.scale.set(1, currentLength / refLength, 1);
                obj.quaternion.setFromUnitVectors(
                    new THREE.Vector3(0, 1, 0),
                    direction.normalize()
                );
            }
        });
        
        if (progress < 1) {
            requestAnimationFrame(tick);
        } else {
            // Update current vertices to final positions
            for (const label in currentVertices) {
                currentVertices[label].copy(endPositions[label]);
            }
            
            // Reinitialize symmetries with new vertex positions
            initializeSymmetries();
            
            isAnimating = false;
            controls.enabled = true;
            document.querySelector('.controls-area').classList.remove('controls-disabled');
        }
    }
    
    requestAnimationFrame(tick);
}

// ========================================
// UI SETUP
// ========================================

function setupButtons() {
    initializeSymmetries();
    
    const buttonGroups = {
        identity: [
            { label: '(1)', perm: '(1)' }
        ],
        rotation: [
            { label: '(123)', perm: '(123)' },
            { label: '(132)', perm: '(132)' },
            { label: '(142)', perm: '(124)' },
            { label: '(124)', perm: '(142)' },
            { label: '(134)', perm: '(134)' },
            { label: '(143)', perm: '(143)' },
            { label: '(243)', perm: '(234)' },
            { label: '(234)', perm: '(243)' },
            { label: '(12)(34)', perm: '(12)(34)' },
            { label: '(13)(24)', perm: '(13)(24)' },
            { label: '(14)(23)', perm: '(14)(23)' }
        ],
        reflection: [
            { label: '(12)', perm: '(12)' },
            { label: '(13)', perm: '(13)' },
            { label: '(14)', perm: '(14)' },
            { label: '(23)', perm: '(23)' },
            { label: '(24)', perm: '(24)' },
            { label: '(34)', perm: '(34)' },
            { label: '(1234)', perm: '(1234)' },
            { label: '(1423)', perm: '(1243)' },
            { label: '(1324)', perm: '(1324)' },
            { label: '(1342)', perm: '(1342)' },
            { label: '(1243)', perm: '(1423)' },
            { label: '(1432)', perm: '(1432)' }
        ]
    };
    
    Object.entries(buttonGroups).forEach(([groupName, buttons]) => {
        const container = document.getElementById(`${groupName}-group`);
        buttons.forEach(({ label, perm }) => {
            const btn = document.createElement('button');
            btn.className = 'symmetry-btn';
            btn.innerHTML = `${label}<span class="btn-type">${SYMMETRIES[perm].type}</span>`;
            btn.onclick = () => {
                if (!isAnimating) {
                    animateTransformation(perm, SYMMETRIES[perm].matrix);
                }
            };
            container.appendChild(btn);
        });
    });
    
    document.getElementById('reset-btn').onclick = () => {
        if (!isAnimating) {
            window.location.reload();
        }
    };
}

// Start the application
window.addEventListener('load', init);
