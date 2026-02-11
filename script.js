document.addEventListener('DOMContentLoaded', function () {
    let answers_el  = document.querySelectorAll('.ques-answer');
    let toggle_btns = document.querySelectorAll('.btn-img');
    
    answers_el  = Array.from(answers_el);
    toggle_btns = Array.from(toggle_btns);

    console.log('toggle_btns', toggle_btns);

    toggle_btns.forEach(btn_el => {
        btn_el.addEventListener('click', function () {
            
            let target_id = this.dataset.target;

            let target_el = document.querySelector(`[data-id="${target_id}"]`)

            if (target_el.classList.contains('active')) {
                return -1;
            }

            answers_el.forEach(answer_el => {
                answer_el.classList.remove('active')
            });

            toggle_btns.forEach(answer_el => {
                answer_el.src = './assets/images/icon-plus.svg';
            });

            btn_el.src = "./assets/images/icon-minus.svg";
            target_el.classList.add('active')

        })
    });

});