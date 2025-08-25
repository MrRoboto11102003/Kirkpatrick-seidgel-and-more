// Get the box element
document.addEventListener('DOMContentLoaded', function() {
    const box = document.getElementById('box');


// Create an empty list to store the coordinates
const coordinates = [];
var lines = [];
var lines_dots = [];
var dots = [];
var curr_dots = [];

function isAboveLine2(point, p, q) {
    const [x, y] = point;
    const [x1, y1] = p;
    const [x2, y2] = q;

    return ((x - x1) * (y2 - y1) - (y - y1) * (x2 - x1)) > 0;
}

function isAboveLine(x,y, p, q) {

    const [x1, y1] = p;
    const [x2, y2] = q;

    return ((x - x1) * (y2 - y1) - (y - y1) * (x2 - x1)) > 0;
}
function isOnLine(x,y, p, q) {
    const [x1, y1] = p;
    const [x2, y2] = q;

    return ((x - x1) * (y2 - y1) - (y - y1) * (x2 - x1)) == 0;
}

function UpperHull(P) {
    if (P.length <= 2) {
        return P; // Base case: return the points if there are 2 or fewer
    } else {
        // Step 2: Compute the median x-coordinate
        const xCoordinates = P.map(point => point[0]);
        const xmed = xCoordinates.sort()[Math.floor(xCoordinates.length / 2)];

        // Step 3: Partition P into two sets L and R
        const L = P.filter(point => point[0] <= xmed);
        const R = P.filter(point => point[0] > xmed);

        // Step 4: Find the upper bridge between L and R
        const [p, q] = findUpperBridge(L, R);

        // Step 5: Filter points in L to the left of p
        const L_prime = L.filter(point => point[0] <= p[0]);

        // Step 6: Filter points in R to the right of q
        const R_prime = R.filter(point => point[0] >= q[0]);

        // Step 7: Recursively compute the upper hull of L_prime
        const LUH = UpperHull(L_prime);

        // Step 8: Recursively compute the upper hull of R_prime
        const RUH = UpperHull(R_prime);

        // Step 9: Concatenate LUH, pq, and RUH as the upper hull of P
        return LUH.concat([p], RUH);
    }
}


function LowerHull(P) {
    if (P.length <= 2) {
        return P; // Base case: return the points if there are 2 or fewer
    } else {
        // Step 2: Compute the median x-coordinate
        const xCoordinates = P.map(point => point[0]);
        const xmed = xCoordinates.sort()[Math.floor(xCoordinates.length / 2)];

        // Step 3: Partition P into two sets L and R
        const L = P.filter(point => point[0] <= xmed);
        const R = P.filter(point => point[0] > xmed);

        // Step 4: Find the upper bridge between L and R
        const [p, q] = findLowerBridge(L, R);

        // Step 5: Filter points in L to the left of p
        const L_prime = L.filter(point => point[0] <= p[0]);

        // Step 6: Filter points in R to the right of q
        const R_prime = R.filter(point => point[0] >= q[0]);

        // Step 7: Recursively compute the upper hull of L_prime
        const LUH = LowerHull(L_prime);

        // Step 8: Recursively compute the upper hull of R_prime
        const RUH = LowerHull(R_prime);

        // Step 9: Concatenate LUH, pq, and RUH as the upper hull of P
        return LUH.concat([p], RUH);
    }
}
//function isAboveLine(point, p, q) {
  //  const [x, y] = point;
   // const [x1, y1] = p;
    //const [x2, y2] = q;

    //return ((x - x1) * (y2 - y1) - (y - y1) * (x2 - x1)) > 0;
//}

// Function to find the upper bridge between two sets of points L and R
function findLowerBridge(L, R) {
    // Your implementation of finding the upper bridge
    // This involves prune-and-search technique
    // You need to return the points p and q which form the upper bridge
    let p, q;

    // Sort points in L and R based on y-coordinates
    L.sort((a, b) => a[1] - b[1]);
    R.sort((a, b) => a[1] - b[1]);

    // Set initial values for p and q
    p = L[0];
    q = R[0];

    console.log(p, q);
    let done = false;
    while (!done) {
        done = true;

        // Find next candidate points in L and R
        let next_p = null, next_q = null;

        // Find next candidate point in L
        for (let i = L.indexOf(p) + 1; i < L.length; i++) {
            if (!isAboveLine2(L[i], p, q)) {
                next_p = L[i];
                break;
            }
        }

        // Find next candidate point in R
        for (let i = R.indexOf(q) + 1; i < R.length; i++) {
            if (!isAboveLine2(R[i], p, q)) {
                next_q = R[i];
                break;
            }
        }

        // Update p and q if new candidates are found
        if (next_p) {
            p = next_p;
            done = false;
        }
        if (next_q) {
            q = next_q;
            done = false;
        }
    }
    
    return [p, q];
}
function findUpperBridge(L, R) {
    // Your implementation of finding the upper bridge
    // This involves prune-and-search technique
    // You need to return the points p and q which form the upper bridge
    let p, q;

    // Sort points in L and R based on y-coordinates
    L.sort((a, b) => a[1] - b[1]);
    R.sort((a, b) => a[1] - b[1]);

    // Set initial values for p and q
    p = L[0];
    q = R[0];

    console.log(p, q);
    let done = false;
    while (!done) {
        done = true;

        // Find next candidate points in L and R
        let next_p = null, next_q = null;

        // Find next candidate point in L
        for (let i = L.indexOf(p) + 1; i < L.length; i++) {
            if (isAboveLine2(L[i], p, q)) {
                next_p = L[i];
                break;
            }
        }

        // Find next candidate point in R
        for (let i = R.indexOf(q) + 1; i < R.length; i++) {
            if (isAboveLine2(R[i], p, q)) {
                next_q = R[i];
                break;
            }
        }

        // Update p and q if new candidates are found
        if (next_p) {
            p = next_p;
            done = false;
        }
        if (next_q) {
            q = next_q;
            done = false;
        }
    }
    
    return [p, q];
}

// Function to visualize the upper hull
function visualizeUpperHull(upperHullPoints) {

    for (let i = 0; i < upperHullPoints.length - 1; i++) {
        const [x1, y1] = upperHullPoints[i];
        const [x2, y2] = upperHullPoints[i + 1];
        createLine(x1, y1, x2, y2, extend = false);
    }
}




// Function to create a line between two points
function createLine(x1,y1,x2,y2,cprint=false) {
    // Get the coordinates of the two points
    x1 = String(x1); 
    y1 = String(y1);  
    x2 = String(x2); 
    y2 = String(y2);

    
    // Create a line element
    const line = document.createElement('div');
    line.className = 'line';
    line.style.height = '2px'; // Set the line thickness
    var adjustedLeft
    var adjustedTop
    const yone = parseInt(y1);
    const ytwo = parseInt(y2);
    const xone = parseInt(x1);
    const xtwo = parseInt(x2);

    if(cprint){console.log(yone,ytwo,xone,xtwo)}

    line.style.width = `${Math.sqrt((x2 - x1) ** 2 + (y2 - y1) ** 2)}px`;
    line.style.transform = `rotate(${Math.atan2(y2 - y1, x2 - x1)}rad)`;

    // Calculate the adjusted left and top positions
    adjustedLeft = (xone+xtwo)/2-Math.sqrt((xtwo - xone) ** 2 + (ytwo - yone) ** 2)/2;
    adjustedTop = (yone+ytwo)/2;

    line.style.left = `${adjustedLeft}px`;
    line.style.top = `${adjustedTop}px`;

    // Append the line to the box
    box.appendChild(line);
    lines.push(line);
    lines_dots.push([xone,yone,xtwo,ytwo]);
}
function extendLine(x1, y1, x2, y2, ex= 200) {

    slope = (y2-y1)/(x2-x1)

    createLine(x1-ex, y1-(ex*slope), x2-(-ex), y2-(-ex*slope),cprint=true);

}
// Function to create a line between two points and color points on either side
function createLineAndColorPoints(x1, y1, x2, y2) {
    // Create a line between the two points
    
    
    // Calculate the slope of the line
    const slope = (y2 - y1) / (x2 - x1);
    createLine(x1, y1, x2, y2);

    // Iterate through the dots and color them based on their position relative to the line
    for (let i = 0; i < dots.length; i++) {
        const dot = dots[i];
        const dotX = dot.offsetLeft;
        const dotY = dot.offsetTop;

        // Calculate the y-coordinate on the line for the given x-coordinate
        const lineY = slope * (dotX - x1) + y1;

        // Color the dot based on its position relative to the line
        if (dotY <= lineY) {
            dot.style.opacity = '1';
        } else {
            curr_dots.splice(curr_dots.indexOf(dot), 1);
            dot.style.opacity = '0.3';
        }
    }
}

// Function to handle the click event
function handleBoxClick(event) {

    var x = event.clientX //- box.getBoundingClientRect().left;
    var y = event.clientY //- box.getBoundingClientRect().top;

    coordinates.push([x, y]);

    x = String(x); 
    y = String(y);    
    // Create a dot element
    const _dot = document.createElement('div');
    _dot.className = 'dot';
    _dot.style.left = `${x}px`;
    _dot.style.top = `${y}px`;

  // Append the dot to the box
  dots.push(_dot);
  curr_dots.push(_dot);
  box.appendChild(_dot);
}
function key_press(event) 
{
    if (event.key === 'Enter')
    createLine(coordinates[coordinates.length - 4], coordinates[coordinates.length - 3], coordinates[coordinates.length - 2], coordinates[coordinates.length - 1]);
    if (event.key === 'Backspace')
    {
    lines[lines.length - 1].style.left = '100px';}
    if (event.key === 'r')
    {
    for (let i = 0; i < 30; i++) {
        const x = Math.floor(Math.random() * (box.offsetWidth - 300)) + 150;
        const y = Math.floor(Math.random() * (box.offsetHeight - 300)) + 150;
        handleBoxClick({clientX: x, clientY: y});
    }
    }
    var timeinterval = 2000;
    if (event.key === 'v')
    {
        var gflag = 0;
        var abovedots = [];
        var belowdots = [];
        var xmin, xmax, xmedian;
        var medline
        var medlineobj
        var timestep = 0;
        var lastpoint

        for (var i = 0; i < curr_dots.length; i++) {
            curr_dots[i].style.opacity = '1';
            curr_dots[i].style.backgroundColor = 'orange';
            if (!xmin || curr_dots[i].offsetLeft < xmin) {
                xmin = curr_dots[i].offsetLeft;
            }
            if (!xmax || curr_dots[i].offsetLeft > xmax) {
                xmax = curr_dots[i].offsetLeft;
            }
        }

        // Calculate the median of the x-coordinates
        const sortedXCoordinates = curr_dots.map(dot => dot.offsetLeft).sort((a, b) => a - b);
        const middleIndex = Math.floor(sortedXCoordinates.length / 2)-1;
        xmedian = sortedXCoordinates[middleIndex];

        for (var j = 0; j < curr_dots.length; j++) {
            if (curr_dots[j].offsetLeft > xmedian) {
                abovedots.push(curr_dots[j]);
                curr_dots[j].style.backgroundColor = 'green';
                curr_dots[j].style.opacity = '1';
            }
            else {
                belowdots.push(curr_dots[j]);
            }
        }
        timestep += 1;
        setTimeout(function() {

            // Randomize the order of the dots
            for (let i = curr_dots.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [curr_dots[i], curr_dots[j]] = [curr_dots[j], curr_dots[i]];
            }
            // Create lines between the above and below points
            for (let i = 1; i < curr_dots.length; i+=2) {
            
                    createLine(curr_dots[i].offsetLeft, curr_dots[i].offsetTop, curr_dots[i-1].offsetLeft, curr_dots[i-1].offsetTop);
            }
        }, timeinterval*timestep);
        timestep+=1
        setTimeout(function() {
            // Sort the lines based on slope
            lines.sort((line1, line2) => {
                const index1 = lines.indexOf(line1);
                const index2 = lines.indexOf(line2);
                const [x1, y1, x2, y2] = lines_dots[index1];
                const [x3, y3, x4, y4] = lines_dots[index2];
                const slope1 =(y2 - y1)/(x2 - x1);
                const slope2 = (y4 - y3)/(x4 - x3);
                return slope1 - slope2;
            });

            lines_dots.sort((dots1, dots2) => {
                const [x1, y1, x2, y2] = dots1;
                const [x3, y3, x4, y4] = dots2;
                const slope1 = (y2 - y1)/(x2 - x1);
                const slope2 =(y4 - y3)/(x4 - x3);
                return slope1 - slope2;
            });
            for (let i = 0; i < lines_dots.length; i++) {
                if (i !== Math.floor(lines_dots.length / 2)) {
                    lines[i].style.opacity = '0.3';
                }
                else {
                    medlineobj = lines[i]
                    medline = lines_dots[i];}
            }
        }, timeinterval*timestep);
        timestep+=1
        setTimeout(function() {
            
            // Extend the median line
            extendLine(medline[2], medline[3], medline[0], medline[1]);
            const lastLine = lines[lines.length - 1];
            var lastLineOffsetTop = lastLine.offsetTop;
            var flag= 1
            var flag2 = 1
            var stopper =1000
            var x 
            var y
            while(flag==1 )//&& flag2==1)
            {
                flag2 = 1	
                flag = 0
                for( let i =0; i<curr_dots.length; i++)
                {
                    x = curr_dots[i].offsetLeft
                    y = curr_dots[i].offsetTop
                    if(isAboveLine(x,y,[medline[2], medline[3]],[medline[0], medline[1]])){curr_dots[i].style.opacity = '1';flag=1;lastpoint = i;}
                    if(isOnLine(x,y,[medline[2], medline[3]],[medline[0], medline[1]])){flag2 = 0;}
                    else {curr_dots[i].style.opacity = '0.35'}
                }
                curr_dots[lastpoint].style.opacity = '1'
                medline[3]-=1
                medline[1]-=1
                lastLineOffsetTop -= 1;
                lastLine.style.top = `${lastLineOffsetTop}px`;
                stopper-=1
                if(stopper==0){console.log("broke"); break}
            }
            //createLine(medline[0], medline[1], medline[2], medline[3]);
        }, timeinterval*timestep);
        timestep+=1
    
        setTimeout(function() {

            box.removeChild(lines[lines.length - 1]);
            box.removeChild(lines[lines.length - 2]);
            
            
            lines.splice(lines.length - 2, 2);
            lines_dots.splice(lines_dots.length - 2, 2);
            lines.forEach(line => {
            line.style.opacity = '1';
        });
            var olddots = box.children.length;
            if (curr_dots[lastpoint].style.backgroundColor === 'orange') {
                const halfIndex = Math.floor(lines.length / 2);
                for (let i = 0; i < halfIndex-1; i++) {
                    lines[i].style.opacity = '0.5';
                    const [x1, y1, x2, y2] = lines_dots[i];
                    if(x2<x1)
                    box.removeChild(curr_dots.find(dot => dot.offsetLeft === x2 && dot.offsetTop === y2));
                    else
                    box.removeChild(curr_dots.find(dot => dot.offsetLeft === x1 && dot.offsetTop === y1));
                }
            } else if (curr_dots[lastpoint].style.backgroundColor === 'green') {
                const halfIndex = Math.floor(lines.length / 2);
                for (let i = halfIndex + 1; i < lines.length; i++) {
                    lines[i].style.opacity = '0.5';
                    const [x1, y1, x2, y2] = lines_dots[i];
                    if(x2>x1)
                    box.removeChild(curr_dots.find(dot => dot.offsetLeft === x2 && dot.offsetTop === y2));
                    else
                    box.removeChild(curr_dots.find(dot => dot.offsetLeft === x1 && dot.offsetTop === y1));
                }
            }
            if (olddots === box.children.length) {
                medlineobj.style.backgroundColor = 'black';
                medlineobj.style.border = '2px solid black';
                gflag = 1;
            } 
        }, timeinterval*timestep);
        timestep+=1
        setTimeout(function() {
            curr_dots.forEach(dot => {
                dot.style.backgroundColor = 'cyan';
                dot.style.opacity = '1';
            });
            
                lines.forEach(line => {
                    box.removeChild(line);})
            console.log(box.children);
            lines.splice(0, lines.length);

            lines_dots.splice(0, lines_dots.length);
            console.log(dots, curr_dots)
            curr_dots = Array.from(box.children);

            if(gflag){box.appendChild(medlineobj);gflag=0}
            console.log(dots, curr_dots)
        }, timeinterval*timestep);
        timeinterval/=200
    }
    if (event.key === 'c')
    {
        var xmin, xmax;
        for (var i = 0; i < curr_dots.length; i++) {
            if (!xmin || curr_dots[i].offsetLeft < xmin.offsetLeft) {
                xmin = curr_dots[i];
            }
            if (!xmax || curr_dots[i].offsetLeft > xmax.offsetLeft) {
                xmax = curr_dots[i];
            }
        }
        createLineAndColorPoints(xmin.offsetLeft, xmin.offsetTop, xmax.offsetLeft,xmax.offsetTop);
    }
    if (event.key === 'b')
    {

    }
    if (event.key === 'u') {
        const upperHull = UpperHull(coordinates);
        visualizeUpperHull(upperHull);
    }
    if (event.key === 'l') {
        const lowerHull = LowerHull(coordinates);
        visualizeUpperHull(lowerHull);
    }
    
    if (event.key === 'x') {
        coordinates.sort((a, b) => a[0] - b[0]);
        const L = coordinates.slice(0, coordinates.length / 2);
        const R = coordinates.slice(coordinates.length / 2);
        console.log(L, R);
        findUpperBridge(L,R)
    }

}

// Add click event listener to the box
box.addEventListener('click', handleBoxClick);
document.addEventListener('keydown', function(event) {

        key_press(event);
});


});
