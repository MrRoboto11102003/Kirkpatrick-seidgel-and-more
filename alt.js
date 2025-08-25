// Get the box element
document.addEventListener('DOMContentLoaded', function() {
    const box = document.getElementById('box');


// Create an empty list to store the coordinates
const coordinates = [];
var lines = [];
var lines_dots = [];
var lines_dots_objs = [];
var dots = [];
var curr_dots = [];
var above_dots = [];
var below_dots = [];
var gflag = 0;
var savedLines = [];

function isAboveLine2(point, p, q) {
    const [x, y] = point;
    const [x1, y1] = p;
    const [x2, y2] = q;

    return ((x - x1) * (y2 - y1) - (y - y1) * (x2 - x1)) > 0;
}

function yintercept(x, y, p, q) {
    const [x1, y1] = p;
    const [x2, y2] = q;


    return -(y2-y1)*(x-x1)/(x2-x1)-y1;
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
        const [p, q] = findUpperBridgeQuicker(L, R);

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
        const [p, q] = findLowerBridgeQuicker(L, R);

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
function findLowerBridgeQuicker(L, R) {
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
function findUpperBridgeQuicker(L, R) {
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


// Function to find the upper bridge between two sets of points L and R
function findLowerBridge(timeinterval) {
    var medline
    var medlineobj
    var timestep = 0;
    var lastpoint
    var flag= 0
    lines.forEach(line => {box.removeChild(line);})
    lines.splice(0, lines.length);

    lines_dots.splice(0, lines_dots.length);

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
            const slope1 = -(y2 - y1)/(x2 - x1);
            const slope2 = -(y4 - y3)/(x4 - x3);
            return slope1 - slope2;
        });

        lines_dots.sort((dots1, dots2) => {
            const [x1, y1, x2, y2] = dots1;
            const [x3, y3, x4, y4] = dots2;
            const slope1 = -(y2 - y1)/(x2 - x1);
            const slope2 = -(y4 - y3)/(x4 - x3);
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
        if (lines_dots.length === 2) {
            const randomIndex = Math.floor(Math.random() * lines_dots.length);
            medlineobj = lines[randomIndex];
            medline = lines_dots[randomIndex];
           }
        // Log the slopes of all lines
        lines.forEach(line => {
            const index = lines.indexOf(line);
            const [x1, y1, x2, y2] = lines_dots[index];
            const slope = -(y2 - y1) / (x2 - x1);
            console.log(`Slope of line ${index + 1}: ${slope}`);
        });
    }, timeinterval*timestep);
    timestep+=1
    var maxYInterceptPoint;
    var secondmaxYInterceptPoint;
    
    setTimeout(function() {
        
        // Extend the median line
        const lastLine = lines[lines.length - 1];
        var lastLineOffsetTop = lastLine.offsetTop;
        var stopper =1000
        var x 
        var y
        var maxYIntercept = -Infinity;
        var secondmaxYIntercept = -Infinity;

        for (let i = 0; i < curr_dots.length; i++) {
            const x = curr_dots[i].offsetLeft;
            const y = curr_dots[i].offsetTop;
            const intercept = (y+yintercept(x, y, [medline[2], medline[3]], [medline[0], medline[1]]));
            if (intercept > maxYIntercept) {
                secondmaxYIntercept = maxYIntercept;
                maxYIntercept = intercept;
                maxYInterceptPoint = curr_dots[i];
            } else if (intercept > secondmaxYIntercept) {
                secondmaxYIntercept = intercept;
                secondmaxYInterceptPoint = curr_dots[i];
            }
        }
        const xx = maxYInterceptPoint.offsetLeft;
        const yy = maxYInterceptPoint.offsetTop;
        const intercept = -yy-yintercept(xx, yy, [medline[2], medline[3]], [medline[0], medline[1]]);
        console.log(maxYInterceptPoint, secondmaxYInterceptPoint)
        console.log(`Y-intercept of maxYInterceptPoint: ${intercept}`);
        console.log(`Second highest intercept: ${secondmaxYIntercept}`);
        
        maxYInterceptPoint.style.width = '40px';
        maxYInterceptPoint.style.height = '40px';
        maxYInterceptPoint.style.opacity = '1';;
        if (intercept == secondmaxYIntercept &&  intercept==0 && maxYInterceptPoint.style.backgroundColor !== secondmaxYInterceptPoint.style.backgroundColor) {
              console.log("upper bridge");
              secondmaxYInterceptPoint.style.width = '40px';
              secondmaxYInterceptPoint.style.height = '40px';
              flag = 1;}
            
        
        extendLine(maxYInterceptPoint.offsetLeft, maxYInterceptPoint.offsetTop, [medline[2], medline[3]], [medline[0], medline[1]]);
        lastpoint = maxYInterceptPoint
    }, timeinterval*timestep);
    timestep+=1

    setTimeout(function() {

        box.removeChild(lines[lines.length - 1]);
        lastpoint.style.width = '20px';
        lastpoint.style.height = '20px';
        if(flag==1)
        {
            secondmaxYInterceptPoint.style.width = '20px';
            secondmaxYInterceptPoint.style.height = '20px';
        }
        lines.splice(lines.length - 1, 1);
        lines_dots.splice(lines_dots.length - 1, 1);
        lines.forEach(line => {
        line.style.opacity = '1';
    });
    const halfIndex = Math.floor(lines.length / 2);
    console.log(halfIndex)
        if (lastpoint.style.backgroundColor === 'orange') {
            for (let i = 0; i < halfIndex; i++) {
                lines[i].style.backgroundColor = 'green';
                console.log(lines[i])
                const [x1, y1, x2, y2] = lines_dots[i];
                const Point1 = curr_dots.find(dot => dot.offsetLeft === x1 && dot.offsetTop === y1);
                const Point2 = curr_dots.find(dot => dot.offsetLeft === x2 && dot.offsetTop === y2);

                if (Point1.offsetLeft < Point2.offsetLeft) {
                    Point1.style.opacity = '0.1';
                    curr_dots = curr_dots.filter(dot => dot !== Point1);
                } else {
                    Point2.style.opacity = '0.1';
                    curr_dots = curr_dots.filter(dot => dot !== Point2);
                }                }
        } else if (lastpoint.style.backgroundColor === 'green') {
            for (let i = halfIndex + 1; i < lines.length; i++) {
                lines[i].style.backgroundColor = 'green';
                console.log(lines[i])
                const [x1, y1, x2, y2] = lines_dots[i];
                const Point1 = curr_dots.find(dot => dot.offsetLeft === x1 && dot.offsetTop === y1);
                const Point2 = curr_dots.find(dot => dot.offsetLeft === x2 && dot.offsetTop === y2);

                if (Point1.offsetLeft > Point2.offsetLeft) {
                    Point1.style.opacity = '0.1';
                    curr_dots = curr_dots.filter(dot => dot !== Point1);
                } else {
                    Point2.style.opacity = '0.1';
                    curr_dots = curr_dots.filter(dot => dot !== Point2);
                } 
            }
        }
    }, timeinterval*timestep);
    timestep+=1
    setTimeout(function() {
        curr_dots.forEach(dot => {
            dot.style.opacity = '1';
        });
        
        lines.forEach(line => {
        box.removeChild(line);})
        lines.splice(0, lines.length);

        lines_dots.splice(0, lines_dots.length);
        if(flag==1) 
        {   console.log("working?")
            curr_dots.forEach(dot => {
            dot.style.opacity = '0.1';
            });
            createLine(maxYInterceptPoint.offsetLeft, maxYInterceptPoint.offsetTop, secondmaxYInterceptPoint.offsetLeft, secondmaxYInterceptPoint.offsetTop);
            maxYInterceptPoint.style.opacity = '1';
            secondmaxYInterceptPoint.style.opacity = '1';
            gflag = 1;
        }
        
    }, timeinterval*timestep);
    
    //createLine(p[0], p[1], q[0], q[1]);
    return flag;
}

function findUpperBridge(timeinterval) {
    var medline
    var medlineobj
    var timestep = 0;
    var lastpoint
    var flag= 0
    lines.forEach(line => {box.removeChild(line);})
    lines.splice(0, lines.length);

    lines_dots.splice(0, lines_dots.length);
    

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
            const slope1 = -(y2 - y1)/(x2 - x1);
            const slope2 = -(y4 - y3)/(x4 - x3);
            return slope1 - slope2;
        });

        lines_dots.sort((dots1, dots2) => {
            const [x1, y1, x2, y2] = dots1;
            const [x3, y3, x4, y4] = dots2;
            const slope1 = -(y2 - y1)/(x2 - x1);
            const slope2 = -(y4 - y3)/(x4 - x3);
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
        if (lines_dots.length === 2) {
            const randomIndex = Math.floor(Math.random() * lines_dots.length);
            medlineobj = lines[randomIndex];
            medline = lines_dots[randomIndex];
           }
        // Log the slopes of all lines
        lines.forEach(line => {
            const index = lines.indexOf(line);
            const [x1, y1, x2, y2] = lines_dots[index];
            const slope = -(y2 - y1) / (x2 - x1);
            console.log(`Slope of line ${index + 1}: ${slope}`);
        });
    }, timeinterval*timestep);
    timestep+=1
    var maxYInterceptPoint;
    var secondmaxYInterceptPoint;
    
    setTimeout(function() {
        
        // Extend the median line
        const lastLine = lines[lines.length - 1];
        var lastLineOffsetTop = lastLine.offsetTop;
        var stopper =1000
        var x 
        var y
        var maxYIntercept = -Infinity;
        var secondmaxYIntercept = -Infinity;

        for (let i = 0; i < curr_dots.length; i++) {
            const x = curr_dots[i].offsetLeft;
            const y = curr_dots[i].offsetTop;
            const intercept = -(y+yintercept(x, y, [medline[2], medline[3]], [medline[0], medline[1]]));
            if (intercept > maxYIntercept) {
                secondmaxYIntercept = maxYIntercept;
                maxYIntercept = intercept;
                maxYInterceptPoint = curr_dots[i];
            } else if (intercept > secondmaxYIntercept) {
                secondmaxYIntercept = intercept;
                secondmaxYInterceptPoint = curr_dots[i];
            }
        }
        const xx = maxYInterceptPoint.offsetLeft;
        const yy = maxYInterceptPoint.offsetTop;
        const intercept = -yy-yintercept(xx, yy, [medline[2], medline[3]], [medline[0], medline[1]]);
        console.log(maxYInterceptPoint, secondmaxYInterceptPoint)
        console.log(`Y-intercept of maxYInterceptPoint: ${intercept}`);
        console.log(`Second highest intercept: ${secondmaxYIntercept}`);
        
        maxYInterceptPoint.style.width = '40px';
        maxYInterceptPoint.style.height = '40px';
        maxYInterceptPoint.style.opacity = '1';;
        if (intercept == secondmaxYIntercept &&  intercept==0 && maxYInterceptPoint.style.backgroundColor !== secondmaxYInterceptPoint.style.backgroundColor) {
              console.log("upper bridge");
              secondmaxYInterceptPoint.style.width = '40px';
              secondmaxYInterceptPoint.style.height = '40px';
              flag = 1;}
            
        
        extendLine(maxYInterceptPoint.offsetLeft, maxYInterceptPoint.offsetTop, [medline[2], medline[3]], [medline[0], medline[1]]);
        lastpoint = maxYInterceptPoint
    }, timeinterval*timestep);
    timestep+=1

    setTimeout(function() {

        box.removeChild(lines[lines.length - 1]);
        lastpoint.style.width = '20px';
        lastpoint.style.height = '20px';
        if(flag==1)
        {
            secondmaxYInterceptPoint.style.width = '20px';
            secondmaxYInterceptPoint.style.height = '20px';
        }
        lines.splice(lines.length - 1, 1);
        lines_dots.splice(lines_dots.length - 1, 1);
        lines.forEach(line => {
        line.style.opacity = '1';
    });
    const halfIndex = Math.floor(lines.length / 2);
    console.log(halfIndex)
        if (lastpoint.style.backgroundColor === 'green') {
            for (let i = 0; i < halfIndex; i++) {
                lines[i].style.backgroundColor = 'green';
                console.log(lines[i])
                const [x1, y1, x2, y2] = lines_dots[i];
                const line = lines[i];
                const Point1 = curr_dots.find(dot => dot.offsetLeft === x1 && dot.offsetTop === y1);
                const Point2 = curr_dots.find(dot => dot.offsetLeft === x2 && dot.offsetTop === y2);

                if (Point1.offsetLeft > Point2.offsetLeft) {
                    Point1.style.opacity = '0.1';
                    curr_dots = curr_dots.filter(dot => dot !== Point1);
                } else {
                    Point2.style.opacity = '0.1';
                    curr_dots = curr_dots.filter(dot => dot !== Point2);
                }                }
        } else if (lastpoint.style.backgroundColor === 'orange') {
            for (let i = halfIndex + 1; i < lines.length; i++) {
                lines[i].style.backgroundColor = 'green';
                console.log(lines[i])
                const [x1, y1, x2, y2] = lines_dots[i];
                const line = lines[i];
                const Point1 = curr_dots.find(dot => dot.offsetLeft === x1 && dot.offsetTop === y1);
                const Point2 = curr_dots.find(dot => dot.offsetLeft === x2 && dot.offsetTop === y2);

                if (Point1.offsetLeft < Point2.offsetLeft) {
                    Point1.style.opacity = '0.1';
                    curr_dots = curr_dots.filter(dot => dot !== Point1);
                } else {
                    Point2.style.opacity = '0.1';
                    curr_dots = curr_dots.filter(dot => dot !== Point2);
                } 
            }
        }
    }, timeinterval*timestep);
    timestep+=1
    setTimeout(function() {
        curr_dots.forEach(dot => {
            dot.style.opacity = '1';
        });
        
        lines.forEach(line => {
        box.removeChild(line);})
        lines.splice(0, lines.length);

        lines_dots.splice(0, lines_dots.length);
        if(flag==1) 
        {   console.log("working?")
            curr_dots.forEach(dot => {
            dot.style.opacity = '0.1';
            });
            createLine(maxYInterceptPoint.offsetLeft, maxYInterceptPoint.offsetTop, secondmaxYInterceptPoint.offsetLeft, secondmaxYInterceptPoint.offsetTop);
            maxYInterceptPoint.style.opacity = '1';
            secondmaxYInterceptPoint.style.opacity = '1';
            gflag = 1;
        }
        
        return flag;
    }, timeinterval*timestep);
    
    //createLine(p[0], p[1], q[0], q[1]);
}

function findLowerBridgeQuick() {
    var medline
    var medlineobj
    var timestep = 0;
    var lastpoint
    var flag= 0
    lines.forEach(line => {box.removeChild(line);})
    lines.splice(0, lines.length);

    lines_dots.splice(0, lines_dots.length);


        // Randomize the order of the dots
        for (let i = curr_dots.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [curr_dots[i], curr_dots[j]] = [curr_dots[j], curr_dots[i]];
        }
        // Create lines between the above and below points
        for (let i = 1; i < curr_dots.length; i+=2) {
        
                //createLine(curr_dots[i].offsetLeft, curr_dots[i].offsetTop, curr_dots[i-1].offsetLeft, curr_dots[i-1].offsetTop);
                lines_dots_objs.push([curr_dots[i], curr_dots[i-1]]);
        }
        console.log(lines_dots_objs.length,lines.length)
        // Sort the lines based on slope
        /*
        lines.sort((line1, line2) => {
            const index1 = lines.indexOf(line1);
            const index2 = lines.indexOf(line2);
            const [x1, y1, x2, y2] = lines_dots[index1];
            const [x3, y3, x4, y4] = lines_dots[index2];
            const slope1 = -(y2 - y1)/(x2 - x1);
            const slope2 = -(y4 - y3)/(x4 - x3);
            return slope1 - slope2;
        });
        */
        lines_dots_objs.sort((dotsObj1, dotsObj2) => {
            const index1 = lines_dots_objs.indexOf(dotsObj1);
            const index2 = lines_dots_objs.indexOf(dotsObj2);
            const [x1, y1, x2, y2] = lines_dots[index1];
            const [x3, y3, x4, y4] = lines_dots[index2];
            const slope1 = -(y2 - y1)/(x2 - x1);
            const slope2 = -(y4 - y3)/(x4 - x3);
            return slope1 - slope2;
        });

        lines_dots.sort((dots1, dots2) => {
            const [x1, y1, x2, y2] = dots1;
            const [x3, y3, x4, y4] = dots2;
            const slope1 = -(y2 - y1)/(x2 - x1);
            const slope2 = -(y4 - y3)/(x4 - x3);
            return slope1 - slope2;
        });

        for (let i = 0; i < lines_dots.length; i++) {
            if (i !== Math.floor(lines_dots.length / 2)) {
                lines[i].style.opacity = '0.3';
            }
            else {
                //medlineobj = lines[i]
                medline = lines_dots[i];}
            }
        if (lines_dots.length === 2) {
            const randomIndex = Math.floor(Math.random() * lines_dots.length);
            //medlineobj = lines[randomIndex];
            medline = lines_dots[randomIndex];
           }

    var maxYInterceptPoint;
    var secondmaxYInterceptPoint;

        var stopper =1000
        var x 
        var y
        var maxYIntercept = -Infinity;
        var secondmaxYIntercept = -Infinity;

        for (let i = 0; i < curr_dots.length; i++) {
            const x = curr_dots[i].offsetLeft;
            const y = curr_dots[i].offsetTop;
            const intercept = (y+yintercept(x, y, [medline[2], medline[3]], [medline[0], medline[1]]));
            if (intercept > maxYIntercept) {
                secondmaxYIntercept = maxYIntercept;
                maxYIntercept = intercept;
                maxYInterceptPoint = curr_dots[i];
            } else if (intercept > secondmaxYIntercept) {
                secondmaxYIntercept = intercept;
                secondmaxYInterceptPoint = curr_dots[i];
            }
        }
        const xx = maxYInterceptPoint.offsetLeft;
        const yy = maxYInterceptPoint.offsetTop;
        const intercept = -yy-yintercept(xx, yy, [medline[2], medline[3]], [medline[0], medline[1]]);
        console.log(maxYInterceptPoint, secondmaxYInterceptPoint)
        console.log(`Y-intercept of maxYInterceptPoint: ${intercept}`);
        console.log(`Second highest intercept: ${secondmaxYIntercept}`);
        
        maxYInterceptPoint.style.width = '40px';
        maxYInterceptPoint.style.height = '40px';
        maxYInterceptPoint.style.opacity = '1';;
        if (intercept == secondmaxYIntercept &&  intercept==0 && maxYInterceptPoint.style.backgroundColor !== secondmaxYInterceptPoint.style.backgroundColor) {
              console.log("upper bridge");
              secondmaxYInterceptPoint.style.width = '40px';
              secondmaxYInterceptPoint.style.height = '40px';
              flag = 1;}
            
        
        extendLine(maxYInterceptPoint.offsetLeft, maxYInterceptPoint.offsetTop, [medline[2], medline[3]], [medline[0], medline[1]]);
        lastpoint = maxYInterceptPoint

        box.removeChild(lines[lines.length - 1]);
        lastpoint.style.width = '20px';
        lastpoint.style.height = '20px';
        if(flag==1)
        {
            secondmaxYInterceptPoint.style.width = '20px';
            secondmaxYInterceptPoint.style.height = '20px';
        }
        lines.splice(lines.length - 1, 1);
        lines_dots.splice(lines_dots.length - 1, 1);

    const halfIndex = Math.floor(lines_dots.length / 2);
    var del_points = []
        if (lastpoint.style.backgroundColor === 'orange') {
            for (let i = 0; i < halfIndex; i++) {
                console.log(lines[i])
                const [x1, y1, x2, y2] = lines_dots[i];
                const Point1 = lines_dots_objs[i][0];
                const Point2 = lines_dots_objs[i][1];

                if (Point1.offsetLeft < Point2.offsetLeft) {
                    Point1.style.opacity = '0.1';
                    del_points.push(Point1)
                } else {
                    Point2.style.opacity = '0.1';
                    del_points.push(Point2)
                }                }
        } else if (lastpoint.style.backgroundColor === 'green') {
            for (let i = halfIndex + 1; i < lines.length; i++) {
                console.log(lines[i])
                const [x1, y1, x2, y2] = lines_dots[i];
                const Point1 = lines_dots_objs[i][0];
                const Point2 = lines_dots_objs[i][1];

                if (Point1.offsetLeft > Point2.offsetLeft) {
                    Point1.style.opacity = '0.1';
                    del_points.push(Point1)
                } else {
                    Point2.style.opacity = '0.1';
                    del_points.push(Point2)
                } 
            }
        }
        curr_dots = curr_dots.filter(dot => !del_points.includes(dot));
        curr_dots.forEach(dot => {
            dot.style.opacity = '1';
        });
        
        lines.forEach(line => {
        box.removeChild(line);})
        lines.splice(0, lines.length);
        lines_dots_objs.splice(0, lines_dots_objs.length);
        lines_dots.splice(0, lines_dots.length);

        if(flag==1) 
        {   console.log("working?")
            curr_dots.forEach(dot => {
            dot.style.opacity = '0.1';
            });
            createLine(maxYInterceptPoint.offsetLeft, maxYInterceptPoint.offsetTop, secondmaxYInterceptPoint.offsetLeft, secondmaxYInterceptPoint.offsetTop);
            maxYInterceptPoint.style.opacity = '1';
            secondmaxYInterceptPoint.style.opacity = '1';
            gflag = 1;
            return [maxYInterceptPoint.offsetLeft, maxYInterceptPoint.offsetTop, secondmaxYInterceptPoint.offsetLeft, secondmaxYInterceptPoint.offsetTop];
        }
        return [0,0,0,0]
}

function findUpperBridgeQuick() {
    var medline
    var medlineobj
    var timestep = 0;
    var lastpoint
    var flag= 0
    lines.forEach(line => {box.removeChild(line);})
    lines.splice(0, lines.length);

    lines_dots.splice(0, lines_dots.length);
    
        // Randomize the order of the dots
        for (let i = curr_dots.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [curr_dots[i], curr_dots[j]] = [curr_dots[j], curr_dots[i]];
        }
        // Create lines between the above and below points
        for (let i = 1; i < curr_dots.length; i+=2) {
        
                createLine(curr_dots[i].offsetLeft, curr_dots[i].offsetTop, curr_dots[i-1].offsetLeft, curr_dots[i-1].offsetTop);
                lines_dots_objs.push([curr_dots[i], curr_dots[i-1]]);
        }
        // Sort the lines based on slope
        lines.sort((line1, line2) => {
            const index1 = lines.indexOf(line1);
            const index2 = lines.indexOf(line2);
            const [x1, y1, x2, y2] = lines_dots[index1];
            const [x3, y3, x4, y4] = lines_dots[index2];
            const slope1 = -(y2 - y1)/(x2 - x1);
            const slope2 = -(y4 - y3)/(x4 - x3);
            return slope1 - slope2;
        });
        lines_dots_objs.sort((dotsObj1, dotsObj2) => {
            const index1 = lines_dots_objs.indexOf(dotsObj1);
            const index2 = lines_dots_objs.indexOf(dotsObj2);
            const [x1, y1, x2, y2] = lines_dots[index1];
            const [x3, y3, x4, y4] = lines_dots[index2];
            const slope1 = -(y2 - y1)/(x2 - x1);
            const slope2 = -(y4 - y3)/(x4 - x3);
            return slope1 - slope2;
        });

        lines_dots.sort((dots1, dots2) => {
            const [x1, y1, x2, y2] = dots1;
            const [x3, y3, x4, y4] = dots2;
            const slope1 = -(y2 - y1)/(x2 - x1);
            const slope2 = -(y4 - y3)/(x4 - x3);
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
        if (lines_dots.length === 2) {
            const randomIndex = Math.floor(Math.random() * lines_dots.length);
            medlineobj = lines[randomIndex];
            medline = lines_dots[randomIndex];
           }
        // Log the slopes of all lines
        lines.forEach(line => {
            const index = lines.indexOf(line);
            const [x1, y1, x2, y2] = lines_dots[index];
            const slope = -(y2 - y1) / (x2 - x1);
        });
    var maxYInterceptPoint;
    var secondmaxYInterceptPoint;
        
        // Extend the median line
        const lastLine = lines[lines.length - 1];
        var lastLineOffsetTop = lastLine.offsetTop;
        var stopper =1000
        var x 
        var y
        var maxYIntercept = -Infinity;
        var secondmaxYIntercept = -Infinity;

        for (let i = 0; i < curr_dots.length; i++) {
            const x = curr_dots[i].offsetLeft;
            const y = curr_dots[i].offsetTop;
            const intercept = -(y+yintercept(x, y, [medline[2], medline[3]], [medline[0], medline[1]]));
            if (intercept > maxYIntercept) {
                secondmaxYIntercept = maxYIntercept;
                maxYIntercept = intercept;
                maxYInterceptPoint = curr_dots[i];
            } else if (intercept > secondmaxYIntercept) {
                secondmaxYIntercept = intercept;
                secondmaxYInterceptPoint = curr_dots[i];
            }
        }
        if(maxYInterceptPoint){
        const xx = maxYInterceptPoint.offsetLeft;
        const yy = maxYInterceptPoint.offsetTop;
        const intercept = -yy-yintercept(xx, yy, [medline[2], medline[3]], [medline[0], medline[1]]);
        
        maxYInterceptPoint.style.width = '40px';
        maxYInterceptPoint.style.height = '40px';
        maxYInterceptPoint.style.opacity = '1';;
        if (intercept == secondmaxYIntercept &&  intercept==0 && maxYInterceptPoint.style.backgroundColor !== secondmaxYInterceptPoint.style.backgroundColor) {
              console.log("upper bridge");
              secondmaxYInterceptPoint.style.width = '40px';
              secondmaxYInterceptPoint.style.height = '40px';
              flag = 1;}
            
        
        extendLine(maxYInterceptPoint.offsetLeft, maxYInterceptPoint.offsetTop, [medline[2], medline[3]], [medline[0], medline[1]]);
        lastpoint = maxYInterceptPoint}

        box.removeChild(lines[lines.length - 1]);
        lastpoint.style.width = '20px';
        lastpoint.style.height = '20px';
        if(flag==1)
        {
            secondmaxYInterceptPoint.style.width = '20px';
            secondmaxYInterceptPoint.style.height = '20px';
        }
        lines.splice(lines.length - 1, 1);
        lines_dots.splice(lines_dots.length - 1, 1);
        lines.forEach(line => {
        line.style.opacity = '1';
    });
    const halfIndex = Math.floor(lines.length / 2);
    var del_points = []
        if (lastpoint.style.backgroundColor === 'green') {
            for (let i = 0; i < halfIndex; i++) {
                lines[i].style.backgroundColor = 'green';
                const [x1, y1, x2, y2] = lines_dots[i];
                const line = lines[i];
                const Point1 = lines_dots_objs[i][0];
                const Point2 = lines_dots_objs[i][1];

                if (Point1.offsetLeft > Point2.offsetLeft) {
                    Point1.style.opacity = '0.1';
                    del_points.push(Point1)
                } else {
                    Point2.style.opacity = '0.1';
                    del_points.push(Point2)
                }                }
        } else if (lastpoint.style.backgroundColor === 'orange') {
            for (let i = halfIndex + 1; i < lines.length; i++) {
                lines[i].style.backgroundColor = 'green';
                const [x1, y1, x2, y2] = lines_dots[i];
                const line = lines[i];
                const Point1 = lines_dots_objs[i][0];
                const Point2 = lines_dots_objs[i][1];

                if (Point1.offsetLeft < Point2.offsetLeft) {
                    Point1.style.opacity = '0.1';
                    del_points.push(Point1)
                } else {
                    Point2.style.opacity = '0.1';
                    del_points.push(Point2)
                } 
            }
        }
        curr_dots = curr_dots.filter(dot => !del_points.includes(dot));
        curr_dots.forEach(dot => {
            dot.style.opacity = '1';
        });
        
        lines.forEach(line => {
        box.removeChild(line);})
        lines.splice(0, lines.length);
        lines_dots_objs.splice(0, lines_dots_objs.length);
        lines_dots.splice(0, lines_dots.length);

        if(flag==1) 
        {   
            curr_dots.forEach(dot => {
            dot.style.opacity = '0.1';
            });
            createLine(maxYInterceptPoint.offsetLeft, maxYInterceptPoint.offsetTop, secondmaxYInterceptPoint.offsetLeft, secondmaxYInterceptPoint.offsetTop);
            maxYInterceptPoint.style.opacity = '1';
            secondmaxYInterceptPoint.style.opacity = '1';
            gflag = 1;
            return [maxYInterceptPoint.offsetLeft, maxYInterceptPoint.offsetTop, secondmaxYInterceptPoint.offsetLeft, secondmaxYInterceptPoint.offsetTop];
        }
        return [0,0,0,0]
      //createLine(p[0], p[1], q[0], q[1]);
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
function extendLine(x, y, p, q, ex= 400) {

    const [x1, y1] = p;
    const [x2, y2] = q;

    slope = (y2-y1)/(x2-x1)

    createLine(x-ex, y-(ex*slope), x-(-ex), y-(-ex*slope),cprint=true);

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
saved_points =[]
function Upperhull(q1,q2,limit) {
    if(limit==0)return 0;
    var p1,p2,coors
    if(q1[0]==q2[0]&&q1[1]==q2[1])return 0;
    curr_dots = [];
        for (let i = 0; i < dots.length; i++) {
            const dot = dots[i];
            const x = dot.offsetLeft;
            const y = dot.offsetTop;
            if (isAboveLine(x, y, q1,q2)||isOnLine(x,y,q1,q2)) {
                curr_dots.push(dot);
            }
        }
    console.log(limit,curr_dots.length,q1,q2,gflag)
    if (curr_dots.length == 0) return 0;
    if (curr_dots.length == 1) {return 0;}
    for (var i = 0; i < curr_dots.length; i++) {
        curr_dots[i].style.opacity = '1';
        curr_dots[i].style.backgroundColor = 'orange';
    }

    const sortedXCoordinates = curr_dots.map(dot => dot.offsetLeft).sort((a, b) => a - b);
    const middleIndex = Math.floor(sortedXCoordinates.length / 2)-1;
    xmedian = sortedXCoordinates[middleIndex];
        for (var j = 0; j < curr_dots.length; j++) {
            if (curr_dots[j].offsetLeft > xmedian) {
                curr_dots[j].style.backgroundColor = 'green';
                curr_dots[j].style.opacity = '1';
            }
    }
    while(gflag==0)
    {coors = findUpperBridgeQuick();}
    gflag=0;
    if(coors[0]<coors[2])    
    {p1 = [coors[0],coors[1]]
    p2 = [coors[2],coors[3]]}
    else
    {p2 = [coors[0],coors[1]]
    p1 = [coors[2],coors[3]]}
    console.log("here",p1,p2)
    //saved_points.push(p1)
    //saved_points.push(p2)
    savedLines.push(lines[lines.length-1])
    lines.pop()
    var x = 0
    Upperhull(q1,p1,limit-1)
    Upperhull(p2,q2,limit-1)
    
    return 0;
}
function Lowerhull(q1,q2,limit) {
    if(limit==0)return 0;
    var p1,p2,coors
    if(q1[0]==q2[0]&&q1[1]==q2[1])return 0;
    curr_dots = [];
        for (let i = 0; i < dots.length; i++) {
            const dot = dots[i];
            const x = dot.offsetLeft;
            const y = dot.offsetTop;
            if (!isAboveLine(x, y, q1,q2)||isOnLine(x,y,q1,q2)) {
                curr_dots.push(dot);
            }
        }
    console.log(limit,curr_dots.length,q1,q2,gflag)
    if (curr_dots.length == 0) return 0;
    if (curr_dots.length == 1) {return 0;}
    for (var i = 0; i < curr_dots.length; i++) {
        curr_dots[i].style.opacity = '1';
        curr_dots[i].style.backgroundColor = 'orange';
    }

    const sortedXCoordinates = curr_dots.map(dot => dot.offsetLeft).sort((a, b) => a - b);
    const middleIndex = Math.floor(sortedXCoordinates.length / 2)-1;
    xmedian = sortedXCoordinates[middleIndex];
        for (var j = 0; j < curr_dots.length; j++) {
            if (curr_dots[j].offsetLeft > xmedian) {
                curr_dots[j].style.backgroundColor = 'green';
                curr_dots[j].style.opacity = '1';
            }
    }
    while(gflag==0)
    {coors = findLowerBridgeQuick();}
    gflag=0;
    if(coors[0]<coors[2])    
    {p1 = [coors[0],coors[1]]
    p2 = [coors[2],coors[3]]}
    else
    {p2 = [coors[0],coors[1]]
    p1 = [coors[2],coors[3]]}
    console.log("here",p1,p2)
    //saved_points.push(p1)
    //saved_points.push(p2)
    savedLines.push(lines[lines.length-1])
    lines.pop()
    Lowerhull(q1,p1,limit-1)
    Lowerhull(p2,q2,limit-1)
    
    return 0;
}

var p,q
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
        const x = Math.floor(Math.random() * (box.offsetWidth - 200)) + 100;
        const y = Math.floor(Math.random() * (box.offsetHeight - 200)) + 100;
        handleBoxClick({clientX: x, clientY: y});
    }
    }
    if (event.key === 't')
    {
    for (let i = 0; i < 500; i++) {
        const x = Math.floor(Math.random() * (box.offsetWidth - 200)) + 100;
        const y = Math.floor(Math.random() * (box.offsetHeight - 200)) + 100;
        handleBoxClick({clientX: x, clientY: y});
    }
    }
    if (event.key === 'y')
    {
    for (let i = 0; i < 5000; i++) {
        const x = Math.floor(Math.random() * (box.offsetWidth - 200)) + 100;
        const y = Math.floor(Math.random() * (box.offsetHeight - 200)) + 100;
        coordinates.push([x, y]);

        const xx = String(x); 
        const yy = String(y);    
        // Create a dot element
        const _dot = document.createElement('div');
        _dot.className = 'dot';
        _dot.style.left = `${xx}px`;
        _dot.style.top = `${yy}px`;
    
      // Append the dot to the box
      dots.push(_dot);
      curr_dots.push(_dot);
      box.appendChild(_dot);
    }
    }
    if (event.key === 'v')
    {
        findUpperBridge(1000);
    }
    if (event.key === 'x')
    {
        var xmin, xmax,xmedian;
        for (var i = 0; i < curr_dots.length; i++) {
            if (!xmin || curr_dots[i].offsetLeft < xmin.offsetLeft) {
                xmin = curr_dots[i];
            }
            if (!xmax || curr_dots[i].offsetLeft > xmax.offsetLeft) {
                xmax = curr_dots[i];
            }
        }
        xmin.style.backgroundColor = 'red';
        xmax.style.backgroundColor = 'red';
        p = [xmin.offsetLeft, xmin.offsetTop]
        q = [xmax.offsetLeft, xmax.offsetTop]
        console.log(p,q)
    }
    if (event.key === 'c')
    {
        curr_dots = [];
        for (let i = 0; i < dots.length; i++) {
            const dot = dots[i];
            const x = dot.offsetLeft;
            const y = dot.offsetTop;
            if (isAboveLine(x, y, p,q)) {
                curr_dots.push(dot);
            }
        }
        
        for (var i = 0; i < curr_dots.length; i++) {
            curr_dots[i].style.opacity = '1';
            curr_dots[i].style.backgroundColor = 'orange';
        }

        const sortedXCoordinates = curr_dots.map(dot => dot.offsetLeft).sort((a, b) => a - b);
        const middleIndex = Math.floor(sortedXCoordinates.length / 2)-1;
        xmedian = sortedXCoordinates[middleIndex];
            for (var j = 0; j < curr_dots.length; j++) {
                if (curr_dots[j].offsetLeft > xmedian) {
                    curr_dots[j].style.backgroundColor = 'green';
                    curr_dots[j].style.opacity = '1';
                }
        }
    }
    if (event.key === 'b')
    {
        console.log("hello",findUpperBridge(100))
    }
    if (event.key === 'n') {
        curr_dots = [];
        for (let i = 0; i < dots.length; i++) {
            const dot = dots[i];
            const x = dot.offsetLeft;
            const y = dot.offsetTop;
            if (!isAboveLine(x, y, p,q)) {
                curr_dots.push(dot);
            }
        }
        
        for (var i = 0; i < curr_dots.length; i++) {
            curr_dots[i].style.opacity = '1';
            curr_dots[i].style.backgroundColor = 'orange';
        }

        const sortedXCoordinates = curr_dots.map(dot => dot.offsetLeft).sort((a, b) => a - b);
        const middleIndex = Math.floor(sortedXCoordinates.length / 2)-1;
        xmedian = sortedXCoordinates[middleIndex];
            for (var j = 0; j < curr_dots.length; j++) {
                if (curr_dots[j].offsetLeft > xmedian) {
                    curr_dots[j].style.backgroundColor = 'green';
                    curr_dots[j].style.opacity = '1';
                }
            }

    }
    if (event.key === 'm') {
        findLowerBridge(100);
    }
    if (event.key === 'a') {
        if (lines.length > 0) {
        box.removeChild(lines[lines.length - 1]);
        lines.pop();
        gflag = 0;
        }
        Upperhull(p,q,8);
        for (let i = 0; i < dots.length; i++) {dots[i].style.backgroundColor = 'cyan';}
    }
    if (event.key === 's') {
        if (lines.length > 0) {
            box.removeChild(lines[lines.length - 1]);
            lines.pop();
            gflag = 0;
            }
        Lowerhull(p,q,8);
        for (let i = 0; i < dots.length; i++) {dots[i].style.backgroundColor = 'cyan';}
    }
    if (event.key === 'l') {
        q1 = [p[0],p[1]]
        q2 = [q[0],q[1]]
        curr_dots = [];
        for (let i = 0; i < dots.length; i++) {
            const dot = dots[i];
            const x = dot.offsetLeft;
            const y = dot.offsetTop;
            if (isAboveLine(x, y, q1,q2)||isOnLine(x,y,q1,q2)) {
                curr_dots.push(dot);
            }
        }
    if (curr_dots.length == 0) return 0;
    if (curr_dots.length == 1) {return 0;}
    for (var i = 0; i < curr_dots.length; i++) {
        curr_dots[i].style.opacity = '1';
        curr_dots[i].style.backgroundColor = 'orange';
    }

    const sortedXCoordinates = curr_dots.map(dot => dot.offsetLeft).sort((a, b) => a - b);
    const middleIndex = Math.floor(sortedXCoordinates.length / 2)-1;
    xmedian = sortedXCoordinates[middleIndex];
        for (var j = 0; j < curr_dots.length; j++) {
            if (curr_dots[j].offsetLeft > xmedian) {
                curr_dots[j].style.backgroundColor = 'green';
                curr_dots[j].style.opacity = '1';
            }
    }
        var coors = []
        gflag=0;
        while(gflag ==0)
        {coors = findUpperBridgeQuick();}
        gflag=0;
        if(coors[0]<coors[2])    
        {p1 = [coors[0],coors[1]]
        p2 = [coors[2],coors[3]]}
        else
        {p2 = [coors[0],coors[1]]
        p1 = [coors[2],coors[3]]}
        createLine(p[0],p[1],p1[0],p1[1]);
        createLine(p2[0],p2[1],q[0],q[1]);

        for(i=0;i<dots.length;i++)
        {
            if(isAboveLine(dots[i].offsetLeft,dots[i].offsetTop,p,p1))
            {
                dots[i].style.opacity = '1';
                dots[i].style.backgroundColor = 'magenta';
            }
            if(isAboveLine(dots[i].offsetLeft,dots[i].offsetTop,p2,q))
            {
                dots[i].style.opacity = '1';
                dots[i].style.backgroundColor = 'maroon';
            }
        }

        
    }
    if(event.key === 'k'){
    while (lines.length > 0) {
        box.removeChild(lines.pop());
    }}
}

// Add click event listener to the box
box.addEventListener('click', handleBoxClick);
document.addEventListener('keydown', function(event) {

        key_press(event);
});


});
