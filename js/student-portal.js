// Course list for the Student Portal. No passwords or course files are kept on this site.
(function () {
        var COURSES = [
            {
                slug: 'cyber',
                title: 'Cybersecurity Awareness for Everyone',
                level: 'Half Day · 3 Hours',
                desc: 'Practical, plain-English training for all staff — spot phishing, protect accounts, handle data safely and report incidents.',
                meta: ['Half Day', '3 Hours', 'From £295']
            },
            {
                slug: 'gdpr',
                title: 'Data Protection & UK GDPR Essentials',
                level: 'One Day · 6 Hours',
                desc: 'Legal obligations, consent, subject access requests and practical data security — with template resources and post-session support.',
                meta: ['One Day', '6 Hours', 'From £495']
            },
            {
                slug: 'systems',
                title: 'Secure Systems & Infrastructure',
                level: 'Two Days · 12 Hours',
                desc: 'Network hardening, secure remote access, monitoring and building a security-first culture — for IT teams and leaders.',
                meta: ['Two Days', '12 Hours', 'From £895']
            },
            {
                slug: 'bespoke',
                title: 'Bespoke Tailored Training',
                level: 'Custom · CPD accreditation in progress',
                desc: 'Custom content built around your organisation — your policies, your risks, your scenarios. Access materials from your tailored session here.',
                meta: ['Custom', 'CPD accreditation in progress', 'From £595/day']
            }
        ];

        var grid = document.getElementById('coursesGrid');
        COURSES.forEach(function (c) {
            var card = document.createElement('div');
            card.className = 'course-card';
            card.innerHTML =
                '<div class="course-top"><span class="course-level">' + c.level + '</span></div>' +
                '<h3>' + c.title + '</h3>' +
                '<p>' + c.desc + '</p>' +
                '<div class="course-meta">' + c.meta.map(function (m) { return '<span>' + m + '</span>'; }).join('') + '</div>' +
                '<div class="course-actions"><a class="btn-primary" href="contact.html">Ask for my materials</a></div>';
            grid.appendChild(card);
        });
})();
