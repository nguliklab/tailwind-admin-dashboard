
'use strict';

const FormsPage = {

    initialized: false,

    init() {

        if (this.initialized) return;

        const form = document.getElementById(

            'components-form'

        );

        const feedback = document.getElementById(

            'form-demo-feedback'

        );

        if (!form || !feedback) return;


        form.addEventListener('form:valid', () => {

            feedback.hidden = false;

        });


        form.addEventListener('input', () => {

            feedback.hidden = true;

        });


        form.addEventListener('reset', () => {

            feedback.hidden = true;

        });


        this.initialized = true;

    }

};
