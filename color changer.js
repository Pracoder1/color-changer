let speed = 1000;
        let rainbowInterval = null;
        const myColors = ['#FF6B6B','#4ECDC4','#45B7D1','#96CEB4','#FFEAA7','#DDA0DD','#98D8C8','#F7DC6F'];

        function changeRandomColor() {
            const randNum = Math.floor(Math.random() * myColors.length);

            document.getElementById('colorDisplay').style.background = myColors[randNum];
            document.getElementById('colorCode').textContent = myColors[randNum];
            document.body.style.background = myColors[randNum];
        }

        function setColor(color) {
            if(rainbowInterval) {
                alert("Stop Rainbow Mode first!");
                return;
            };

            document.getElementById('colorDisplay').style.background = color;
            document.getElementById('colorCode').textContent = color;
            document.body.style.background = color;
        }

        function changeGradient() {
            if(rainbowInterval) {
                alert("Stop Rainbow Mode first!");
                return;
            };

            const angle = 45;
            const randNum1 = Math.floor(Math.random() * myColors.length);
            const randNum2 = Math.floor(Math.random() * myColors.length);
            const gradient = `linear-gradient(${angle}deg, ${myColors[randNum1]}, ${myColors[randNum2]})`

            document.getElementById('colorDisplay').style.background = gradient;
            document.body.style.background = gradient;
        }

        function updateSpeed() {
            const sliderSpeed = document.getElementById('speed');
            speed = parseInt(sliderSpeed.value);

            if(rainbowInterval) {
                clearInterval(rainbowInterval);
                startRainbowMode();
            }
        }

        function startRainbowMode() {
            if(rainbowInterval) {
                clearInterval(rainbowInterval);
            };

            rainbowInterval = setInterval(() => {
                changeRandomColor();
            }, speed);
        }

        function stopRainbowMode() {
            if(rainbowInterval) {
                clearInterval(rainbowInterval);
                rainbowInterval = null;
            }
        }