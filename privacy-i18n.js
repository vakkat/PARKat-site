window.I18N = {
  el: {
    nav_home: "Αρχική",
    nav_download: "Λήψη",
    nav_guide: "Οδηγίες χρήσης",
    nav_privacy: "Πολιτική Απορρήτου",

    privacy_title: "Πολιτική Απορρήτου",
    privacy_subtitle: "Πώς συλλέγουμε, χρησιμοποιούμε, αποθηκεύουμε και διαγράφουμε δεδομένα στο πλαίσιο της ερευνητικής εφαρμογής PARKat.",
    privacy_effective_label: "Ημερομηνία ισχύος:",
    privacy_effective_value: "21 Σεπτεμβρίου 2026 (Έκδοση συγκατάθεσης 2026-09-21)",

    pp_1_title: "1. Δεδομένα που συλλέγουμε",
    pp_1_a: "Ακριβής τοποθεσία (GPS): Συλλέγεται κατά τη διάρκεια ενεργών διαδρομών (αυτόματων και χειροκίνητων), συμπεριλαμβανομένης της λειτουργίας στο παρασκήνιο («Να επιτρέπεται πάντα» / Always), μαζί με την ταχύτητα, την ακρίβεια τοποθεσίας (accuracy_m) και ένδειξη αν η καταγραφή έγινε στο παρασκήνιο.",
    pp_1_b: "Χρονικές σημάνσεις και φάσεις διαδρομής: Ώρες έναρξης και λήξης και φάσεις διαδρομής (driving, cruising, parkedWalking, ended).",
    pp_1_c: "Κίνηση συσκευής και αναγνώριση δραστηριότητας (μη υγειονομική χρήση): Οι τιμές επιταχυνσιόμετρου, η αναγνώριση κίνησης του λειτουργικού συστήματος (ACTIVITY_RECOGNITION στο Android, CoreMotion στο iOS) και η κατάσταση σύνδεσης με το αυτοκίνητο (ήχος αυτοκινήτου / Android Auto / CarPlay) χρησιμοποιούνται αποκλειστικά για την ανίχνευση μεταβάσεων μεταξύ οδήγησης και πεζής μετακίνησης, ώστε να ξεκινούν και να σταματούν αυτόματα οι διαδρομές αυτοκινήτου, καθώς και για συγκοινωνιακή έρευνα. Το PARKat δεν είναι εφαρμογή υγείας, ιατρικής ή φυσικής κατάστασης (fitness): δεν συλλέγονται, δεν αποθηκεύονται και δεν προβάλλονται δεδομένα υγείας, ιατρικά, βιομετρικά, αριθμός βημάτων ή δεδομένα άσκησης.",
    pp_1_d: "Επιλογές ελέγχου χρήστη και ερωτηματολόγιο: Συντεταγμένες/ετικέτα τελικού προορισμού, σημείο έναρξης αναζήτησης στάθμευσης, σκοπός διαδρομής, τύπος στάθμευσης, χρήση εργαλείου πλοήγησης και εξοικείωση με την περιοχή (1–5).",
    pp_1_e: "Ανώνυμο αναγνωριστικό και μεταδεδομένα εφαρμογής: Τυχαία παραγόμενο ανώνυμο αναγνωριστικό χρήστη (user_XXXXXX), ανώνυμο Firebase Auth UID, προτίμηση γλώσσας (el/en) και καταγραφή συγκατάθεσης (έκδοση, χρόνος αποδοχής). Δεν συλλέγονται ονόματα, email ή προσωπικά στοιχεία ταυτότητας.",
    pp_1_f: "Τοπικός έλεγχος και ειδοποιήσεις: Οι καταγεγραμμένες διαδρομές αποθηκεύονται πρώτα τοπικά στη συσκευή στις «Εκκρεμείς», ώστε να μπορείς να τις ελέγξεις ή να τις διαγράψεις πριν από την αποστολή. Οι τοπικές ειδοποιήσεις χρησιμοποιούνται μόνο για κατάσταση καταγραφής και υπενθύμιση ελέγχου.",

    pp_2_title: "2. Σκοπός και νομική βάση επεξεργασίας",
    pp_2_text: "Η συλλογή και επεξεργασία δεδομένων πραγματοποιείται αποκλειστικά για ακαδημαϊκή/ερευνητική χρήση στο πλαίσιο της διδακτορικής έρευνας PARKat. Η νομική βάση επεξεργασίας είναι η ρητή συγκατάθεση του συμμετέχοντος (έκδοση 2026-09-21), η οποία παρέχεται εντός της εφαρμογής πριν από κάθε συλλογή δεδομένων.",

    pp_3_title: "3. Αποθήκευση, επεξεργασία και ασφάλεια",
    pp_3_text: "Τα δεδομένα αποθηκεύονται σε υποδομή Google Firebase / Cloud Firestore και υποβάλλονται σε επεξεργασία μέσω επικυρωμένων Firebase Cloud Functions πάνω από κρυπτογραφημένες συνδέσεις HTTPS, με προστασία Firebase App Check (Play Integrity στο Android / App Attest στο iOS) και κανόνες πρόσβασης αποκλειστικά ανά κάτοχο.",
    pp_3_maps: "Κατά την αναζήτηση τελικού προορισμού στον έλεγχο διαδρομής, το κείμενο αναζήτησης και κατά προσέγγιση συντεταγμένες περιοχής αποστέλλονται στο OpenStreetMap (Nominatim) ή στο Google Places API αποκλειστικά για την επιστροφή προτάσεων διευθύνσεων. Τα πλακίδια χάρτη ανακτώνται από OpenStreetMap / Stadia Maps και αποθηκεύονται προσωρινά τοπικά στη συσκευή.",

    pp_4_title: "4. Κοινοποίηση δεδομένων και ανώνυμη κατάταξη",
    pp_4_a: "Δεν πωλούμε δεδομένα σε τρίτους.",
    pp_4_b: "Δεν κοινοποιούμε προσωπικά δεδομένα για εμπορικούς ή διαφημιστικούς σκοπούς.",
    pp_4_c: "Η εντός της εφαρμογής «Κατάταξη» (Leaderboard) εμφανίζει μόνο ανώνυμα αναγνωριστικά user_XXXXXX και συγκεντρωτικό αριθμό διαδρομών / συνολικό χρόνο αναζήτησης. Δεν κοινοποιούνται συντεταγμένες GPS ή διαδρομές σε άλλους χρήστες.",
    pp_4_d: "Ανώνυμα ή συγκεντρωτικά αποτελέσματα ενδέχεται να χρησιμοποιηθούν σε επιστημονικές δημοσιεύσεις και ακαδημαϊκές παρουσιάσεις.",

    pp_5_title: "5. Διατήρηση δεδομένων",
    pp_5_text: "Τα δεδομένα διατηρούνται μόνο για όσο απαιτείται για τους σκοπούς του ερευνητικού έργου. Όπου είναι εφικτό, τα δεδομένα ανωνυμοποιούνται περαιτέρω πριν από επιστημονική ανάλυση ή δημοσίευση.",

    pp_delete_title: "6. Διαγραφή δεδομένων",
    pp_delete_intro: "Μπορείς να ελέγχεις ή να διαγράφεις τα δεδομένα σου με δύο τρόπους:",
    pp_delete_inapp: "Απευθείας στην εφαρμογή: Διέγραψε οποιαδήποτε εκκρεμή διαδρομή πριν από την αποστολή, ή επεξεργάσου/διέγραψε μια ήδη ανεβασμένη διαδρομή από την καρτέλα «Διαδρομές» εντός 7 ημερών από την αποστολή.",
    pp_delete_email: "Με email: Ζήτησε τη διαγραφή συγκεκριμένων διαδρομών ή όλων των δεδομένων που συνδέονται με το ανώνυμο αναγνωριστικό σου (user_XXXXXX, όπως εμφανίζεται στην κορυφή της Αρχικής οθόνης).",
    pp_contact_label: "Email επικοινωνίας:",
    pp_contact_value: "kvakrinou@mail.ntua.gr",

    pp_7_title: "7. Τα δικαιώματά σου (GDPR)",
    pp_7_text: "Σύμφωνα με τον Γενικό Κανονισμό Προστασίας Δεδομένων (GDPR), έχεις δικαίωμα πρόσβασης, διόρθωσης, διαγραφής, περιορισμού της επεξεργασίας και ανάκλησης της συγκατάθεσής σου οποιαδήποτε στιγμή. Για οποιοδήποτε αίτημα, επικοινώνησε στο παραπάνω email αναφέροντας το αναγνωριστικό user_XXXXXX.",

    pp_8_title: "8. Υπεύθυνος επεξεργασίας",
    pp_8_text: "Κατερίνα Βακρινού, Υποψήφια Διδάκτορας, Τομέας Συγκοινωνιακού Σχεδιασμού και Υποδομών, Εθνικό Μετσόβιο Πολυτεχνείο (ΕΜΠ) – Ερευνητικό πείραμα PARKat (kvakrinou@mail.ntua.gr).",

    footer_left: "© PARKat – DSAIT, NTUA",
    footer_privacy: "Πολιτική Απορρήτου"
  },

  en: {
    nav_home: "Home",
    nav_download: "Download",
    nav_guide: "User guide",
    nav_privacy: "Privacy Policy",

    privacy_title: "Privacy Policy",
    privacy_subtitle: "How we collect, use, store, and delete data within the PARKat research application.",
    privacy_effective_label: "Effective date:",
    privacy_effective_value: "21 September 2026 (Consent version 2026-09-21)",

    pp_1_title: "1. Data we collect",
    pp_1_a: "Precise GPS location: Collected during active trips (both automatic and manual), including in the background (“Allow all the time” / “Always”), along with speed, location accuracy (accuracy_m), and whether recording occurred in the background.",
    pp_1_b: "Timestamps and trip phases: Trip start and end times and trip phases (driving, cruising, parkedWalking, ended).",
    pp_1_c: "Device motion and activity recognition (non-health use): Accelerometer values, OS activity/motion recognition (ACTIVITY_RECOGNITION on Android, CoreMotion on iOS), and car-audio / Android Auto / CarPlay connection state are used solely to detect driving and walking transitions so car trips start and end automatically and to support transportation research. PARKat is not a health, medical, or fitness app: no health, medical, biometric, step-count, or workout data is collected, stored, or displayed.",
    pp_1_d: "User review and survey inputs: Final destination coordinates/label, cruising start point, trip purpose, parking type, navigation tool use, and area familiarity (scale 1–5).",
    pp_1_e: "Anonymous identifier and app metadata: Randomly generated anonymous user ID (user_XXXXXX), anonymous Firebase Auth UID, language preference (el/en), and consent record (version, accepted_at). No names, email addresses, or personal identifiers are collected.",
    pp_1_f: "Local-first control and notifications: Recorded trips are saved locally on your device first under Pending so you can review or delete them before uploading. Local notifications are used only for recording status and review reminders.",

    pp_2_title: "2. Purpose and legal basis",
    pp_2_text: "Data is collected exclusively for academic research within the PARKat doctoral research study. The legal basis for processing is the participant’s explicit informed consent (version 2026-09-21), provided inside the application prior to data collection.",

    pp_3_title: "3. Storage, processing, and security",
    pp_3_text: "Data is stored in Google Firebase / Cloud Firestore and processed via validated Firebase Cloud Functions over encrypted HTTPS connections, protected by Firebase App Check (Play Integrity on Android / App Attest on iOS) and owner-only database access rules.",
    pp_3_maps: "When searching for a final destination during trip review, the search query and approximate area coordinates are sent to OpenStreetMap (Nominatim) or Google Places API solely to return address suggestions. Map tiles are fetched from OpenStreetMap / Stadia Maps and cached locally on the device.",

    pp_4_title: "4. Data sharing and anonymous leaderboard",
    pp_4_a: "We do not sell data to third parties.",
    pp_4_b: "We do not share personal data for commercial or advertising purposes.",
    pp_4_c: "The in-app Leaderboard displays only anonymous user_XXXXXX IDs and aggregate trip counts / total cruising time. No GPS coordinates or route paths are shared with other users.",
    pp_4_d: "Anonymized or aggregated results may be used in academic publications and scientific presentations.",

    pp_5_title: "5. Data retention",
    pp_5_text: "Data is retained only as long as necessary for the research project. Where possible, data is further anonymized prior to scientific analysis and publication.",

    pp_delete_title: "6. Data deletion",
    pp_delete_intro: "You can remove or edit your data in two ways:",
    pp_delete_inapp: "Directly in the app: Delete any pending trip before upload, or edit/delete an uploaded trip from the Activity tab within 7 days of upload.",
    pp_delete_email: "By email: Request deletion of specific trips or all data associated with your anonymous user ID (user_XXXXXX, displayed at the top of the Home screen).",
    pp_contact_label: "Contact email:",
    pp_contact_value: "kvakrinou@mail.ntua.gr",

    pp_7_title: "7. Your GDPR rights",
    pp_7_text: "Under the General Data Protection Regulation (GDPR), you have the right to access, rectify, erase, or restrict processing of your data and to withdraw consent at any time. For any request, contact the email above and include your user_XXXXXX ID.",

    pp_8_title: "8. Data controller",
    pp_8_text: "Katerina Vakrinou, Ph.D. Candidate, Department of Transportation Planning and Engineering, National Technical University of Athens (NTUA) – PARKat Research Experiment (kvakrinou@mail.ntua.gr).",

    footer_left: "© PARKat – DSAIT, NTUA",
    footer_privacy: "Privacy Policy"
  }
};
