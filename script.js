// ====================================================================
// DOG-MATCH - RAZZE CANINE & CONSIGLI DI ADDESTRAMENTO
// Logic: Fetch public TheDogAPI, Dynamic Tags, Professional Trainer Tips Engine
// ====================================================================

document.addEventListener('DOMContentLoaded', () => {

    const breedSelect = document.getElementById('breed-select');
    const statusMessage = document.getElementById('status-message');
    const dogCard = document.getElementById('dog-card');
    const dogImage = document.getElementById('dog-image');
    const dogName = document.getElementById('dog-name');
    const dogTemperament = document.getElementById('dog-temperament');
    const dogLifespan = document.getElementById('dog-lifespan');
    const dogWeight = document.getElementById('dog-weight');
    const dogHeight = document.getElementById('dog-height');
    const dogGroup = document.getElementById('dog-group');
    const trainerTip = document.getElementById('trainer-tip');

    let breedsList = [];

    // Fallback locale in caso di assenza di internet o errori dell'API esterna
    const fallbackBreeds = [
        {
            id: 991,
            name: "Golden Retriever",
            temperament: "Intelligent, Kind, Reliable, Friendly, Trustworthy, Confident",
            life_span: "10 - 12 years",
            weight: { metric: "25 - 34" },
            height: { metric: "51 - 61" },
            breed_group: "Sporting",
            image: { url: "https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&q=80&w=600" }
        },
        {
            id: 992,
            name: "Pastore Tedesco (German Shepherd)",
            temperament: "Alert, Loyal, Obedient, Curious, Confident, Intelligent, Watchful, Courageous",
            life_span: "10 - 13 years",
            weight: { metric: "22 - 40" },
            height: { metric: "55 - 65" },
            breed_group: "Herding",
            image: { url: "https://images.unsplash.com/photo-1589941013453-ec89f33b5e95?auto=format&fit=crop&q=80&w=600" }
        },
        {
            id: 993,
            name: "Border Collie",
            temperament: "Tenacious, Keen, Energetic, Responsive, Alert, Intelligent",
            life_span: "12 - 15 years",
            weight: { metric: "14 - 20" },
            height: { metric: "46 - 56" },
            breed_group: "Herding",
            image: { url: "https://images.unsplash.com/photo-1503256207526-0d5d80fa2f47?auto=format&fit=crop&q=80&w=600" }
        },
        {
            id: 994,
            name: "Chihuahua",
            temperament: "Devoted, Lively, Alert, Quick, Courageous",
            life_span: "12 - 20 years",
            weight: { metric: "1 - 3" },
            height: { metric: "15 - 23" },
            breed_group: "Toy",
            image: { url: "chihuahua.png" }
        },
        {
            id: 995,
            name: "Rottweiler",
            temperament: "Steady, Good-natured, Fearless, Devoted, Self-assured, Alert, Courageous, Obedient",
            life_span: "8 - 10 years",
            weight: { metric: "38 - 50" },
            height: { metric: "56 - 69" },
            breed_group: "Working",
            image: { url: "https://images.unsplash.com/photo-1567752881298-894bb81f9379?auto=format&fit=crop&q=80&w=600" }
        }
    ];

    // Carica l'API delle razze canine
    fetch('https://api.thedogapi.com/v1/breeds')
        .then(response => {
            if (!response.ok) throw new Error("Errore nel caricamento delle razze.");
            return response.json();
        })
        .then(data => {
            // Filtra solo le razze che hanno un'immagine valida o dati completi
            breedsList = data.filter(b => b.image && b.image.url);
            
            // Se la lista è vuota per qualche strano motivo, usa il fallback
            if (breedsList.length === 0) {
                useFallbackData("Risposta API vuota. Caricamento dati locali...");
            } else {
                initDropdown();
            }
        })
        .catch(err => {
            console.warn("Impossibile connettersi all'API esterna, utilizzo dati locali di riserva.", err);
            useFallbackData("Modalità offline: caricamento razze preimpostate...");
        });

    function useFallbackData(msg) {
        breedsList = fallbackBreeds;
        console.log(msg);
        initDropdown();
    }

    // Popola il menu a tendina con le razze disponibili
    function initDropdown() {
        if (!breedSelect) return;

        // Pulisci
        breedSelect.innerHTML = '<option value="">-- Seleziona una razza --</option>';

        // Ordina alfabeticamente per nome
        breedsList.sort((a, b) => a.name.localeCompare(b.name));

        // Aggiungi le opzioni
        breedsList.forEach(breed => {
            const option = document.createElement('option');
            option.value = breed.id;
            option.textContent = breed.name;
            breedSelect.appendChild(option);
        });

        // Abilita la selezione e nascondi lo spinner
        breedSelect.disabled = false;
        if (statusMessage) {
            statusMessage.style.display = 'none';
        }
    }

    // Gestisci il cambio di selezione della razza
    breedSelect.addEventListener('change', (event) => {
        const selectedId = parseInt(event.target.value);
        if (!selectedId) {
            dogCard.style.display = 'none';
            return;
        }

        // Trova la razza selezionata nella lista
        const breed = breedsList.find(b => b.id === selectedId);
        if (!breed) return;

        // 1. Imposta Nome e Dati Tecnici (con traduzione in italiano)
        dogName.textContent = breed.name;
        
        let lifespanText = (breed.life_span || "Dato non disponibile")
            .replace(/years/g, 'anni')
            .replace(/year/g, 'anno');
        dogLifespan.textContent = lifespanText;
        
        // Peso (gestione formati metrici dell'API)
        const weightKg = breed.weight && breed.weight.metric ? breed.weight.metric : "Dato non disponibile";
        dogWeight.textContent = weightKg.includes("NaN") ? "Dato non disponibile" : `${weightKg} Kg`;

        // Altezza
        const heightCm = breed.height && breed.height.metric ? breed.height.metric : "Dato non disponibile";
        dogHeight.textContent = heightCm.includes("NaN") ? "Dato non disponibile" : `${heightCm} Cm`;

        // Gruppo (traduzione gruppi comuni)
        let groupText = breed.breed_group || "Da compagnia / Altro";
        const groupTranslations = {
            'Sporting': 'Cani da Riporto/Caccia',
            'Herding': 'Cani da Pastore',
            'Toy': 'Cani da Compagnia',
            'Hound': 'Segugi e Levrieri',
            'Working': 'Cani da Lavoro/Utilità',
            'Terrier': 'Terrier',
            'Non-Sporting': 'Cani da Compagnia/Show',
            'Mixed': 'Incrocio'
        };
        dogGroup.textContent = groupTranslations[groupText] || groupText;

        // 2. Imposta l'Immagine
        if (breed.name.toLowerCase().includes('chihuahua')) {
            dogImage.src = "chihuahua.png";
        } else if (breed.image && breed.image.url) {
            dogImage.src = breed.image.url;
        } else {
            dogImage.src = "https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&q=80&w=600";
        }
        dogImage.alt = `Foto di un ${breed.name}`;

        // Gestione errori di caricamento immagine (es. link dell'API rotto o hotlinking bloccato)
        dogImage.onerror = () => {
            dogImage.src = "https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&q=80&w=600";
            dogImage.onerror = null; // Evita loop infiniti
        };

        // 3. Genera i tag per il Temperamento
        dogTemperament.innerHTML = "";
        if (breed.temperament) {
            const traits = breed.temperament.split(',').map(t => t.trim());
            traits.forEach(trait => {
                const tagSpan = document.createElement('span');
                tagSpan.className = 'tag';
                tagSpan.textContent = translateTrait(trait);
                dogTemperament.appendChild(tagSpan);
            });
        } else {
            // Fallback se il temperamento non è censito nell'API
            const defSpan = document.createElement('span');
            defSpan.className = 'tag';
            defSpan.textContent = "Equilibrato";
            dogTemperament.appendChild(defSpan);
        }

        // 4. Genera il Consiglio dell'Addestratrice Giulia in base al temperamento
        trainerTip.innerHTML = generateGiuliaTrainingTip(breed.name, breed.temperament);

        // Mostra la scheda del cane
        dogCard.style.display = 'block';
    });

    // --- DIZIONARIO DI TRADUZIONE DEI TRATTI CARATTERIALI IN ITALIANO ---
    const traitTranslations = {
        'stubborn': 'Testardo', 'alert': 'Reattivo', 'lively': 'Vivace', 'loyal': 'Fedele',
        'independent': 'Indipendente', 'playful': 'Giocherellone', 'gentle': 'Dolce',
        'friendly': 'Amichevole', 'intelligent': 'Intelligente', 'loving': 'Affettuoso',
        'protective': 'Protettivo', 'courageous': 'Coraggioso', 'obedient': 'Obbediente',
        'curious': 'Curioso', 'watchful': 'Attento', 'patient': 'Paziente',
        'active': 'Attivo', 'energetic': 'Energetico', 'confident': 'Sicuro di sé',
        'trustworthy': 'Affidabile', 'easygoing': 'Docile', 'bold': 'Audace',
        'brave': 'Valoroso', 'calm': 'Calmo', 'docile': 'Mite', 'proud': 'Fiero',
        'reliable': 'Fidato', 'companionable': 'Socievole', 'determined': 'Determinato',
        'devoted': 'Devoto', 'quick': 'Rapido', 'athletic': 'Atletico', 'fearless': 'Coraggioso',
        'vocal': 'Chiassoso', 'affectionate': 'Affettuoso', 'assertive': 'Deciso',
        'clownish': 'Buffo', 'tenacious': 'Tenace', 'keen': 'Appassionato', 'steady': 'Equilibrato',
        'good-natured': 'Buono', 'self-assured': 'Sicuro di sé', 'dignified': 'Dignitoso',
        'responsive': 'Reattivo', 'feisty': 'Energico', 'trusting': 'Fiducioso',
        'even tempered': 'Equilibrato', 'suspicious': 'Diffidente', 'quiet': 'Tranquillo',
        'gay': 'Allegro', 'joyful': 'Gioioso', 'merry': 'Allegro', 'hardy': 'Robusto',
        'wild': 'Vivace', 'excitable': 'Eccitabile', 'attentive': 'Attento', 
        'trainable': 'Addestrabile', 'aloof': 'Distaccato', 'sensitive': 'Sensibile',
        'kind': 'Buono', 'sensitive': 'Sensibile'
    };

    function translateTrait(englishTrait) {
        const lower = englishTrait.toLowerCase().trim();
        return traitTranslations[lower] || englishTrait;
    }

    // --- MOTORE DEI CONSIGLI DI ADDESTRAMENTO DI GIULIA (PRIMA PERSONA) ---
    function generateGiuliaTrainingTip(breedName, temperament) {
        if (!temperament) {
            return `Il <strong>${breedName}</strong> ha un carattere generalmente equilibrato. Ti consiglio di puntare molto sul gioco condiviso e sulla socializzazione precoce fin dai primi mesi di vita per costruire una relazione solida e di fiducia.`;
        }

        const tempLower = temperament.toLowerCase();
        let tips = [];

        // 1. Cani attivi / energetici
        if (tempLower.includes('active') || tempLower.includes('energetic') || tempLower.includes('wild') || tempLower.includes('lively') || tempLower.includes('playful')) {
            tips.push(`🐾 <strong>Gestione dell'energia:</strong> Avendo un temperamento molto attivo, ti consiglio lunghe passeggiate ed esercizi dinamici. Ottimi i <strong>giochi di problem solving</strong> in casa per canalizzare l'iperattività e stancarlo mentalmente.`);
        }
        
        // 2. Cani testardi / indipendenti
        if (tempLower.includes('stubborn') || tempLower.includes('independent') || tempLower.includes('willful') || tempLower.includes('aloof')) {
            tips.push(`🐾 <strong>Collaborazione:</strong> Questa razza ha una forte personalità indipendente. Ti consiglio sessioni di addestramento molto brevi (5-10 minuti), divertenti e impostate sul <strong>rinforzo positivo (biscottini e gioco)</strong>. Evita forzature o punizioni che lo spingerebbero a chiudersi.`);
        }

        // 3. Cani intelligenti / reattivi
        if (tempLower.includes('intelligent') || tempLower.includes('clever') || tempLower.includes('alert') || tempLower.includes('trainable') || tempLower.includes('watchful')) {
            tips.push(`🐾 <strong>Stimolazione mentale:</strong> La sua straordinaria intelligenza richiede costanti attività cognitive. Ti suggerisco di impegnarlo con la <strong>ricerca olfattiva (giochi di fiuto)</strong>. Trovare oggetti o cibo nascosto lo aiuta a rilassarsi e a scaricare la stanchezza mentale.`);
        }

        // 4. Cani protettivi / territoriali / coraggiosi
        if (tempLower.includes('protective') || tempLower.includes('wary') || tempLower.includes('courageous') || tempLower.includes('fearless')) {
            tips.push(`🐾 <strong>Socializzazione guidata:</strong> Avendo un naturale istinto di guardia, è fondamentale curare la socializzazione con estranei fin da cucciolo. Ti raccomando di abituarlo a contesti diversi con calma, premiando lo stato di calma e il disinteresse verso gli stimoli esterni.`);
        }

        // 5. Cani dolci / sensibili / affettuosi
        if (tempLower.includes('gentle') || tempLower.includes('loving') || tempLower.includes('loyal') || tempLower.includes('sensitive') || tempLower.includes('kind')) {
            tips.push(`🐾 <strong>Sensibilità e legame:</strong> È un cane molto sensibile che risente degli sbalzi d'umore del proprietario. Ti raccomando di utilizzare toni di voce calmi e gentili. Lavora molto sul contatto visivo e sulle coccole per rafforzare la vostra intesa.`);
        }

        // Se non corrisponde a nessuno dei precedenti
        if (tips.length === 0) {
            return `Il <strong>${breedName}</strong> ha un carattere unico. Come addestratrice, ti consiglio di concentrarti sulla comunicazione chiara e non verbale (i gesti del corpo) e di strutturare sessioni di gioco collaborativo (es. lo scambio di giocattoli) per aumentare la coordinazione tra voi due.`;
        }

        // Unisce al massimo i primi due consigli pertinenti trovati per non affollare la scheda
        return tips.slice(0, 2).join(' <br><br> ');
    }

});
