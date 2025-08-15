document.addEventListener('DOMContentLoaded', () => {

    const questions_data = [
        // Chapter 6: Introduction to Computer Networks - 100 Questions
        {"question": "What is the primary objective of computer networks?", "urdu_question": "کمپیوٹر نیٹ ورکس کا بنیادی مقصد کیا ہے؟", "options": ["Increase computational power", "Enable resource sharing and data communication", "Enhance graphic capabilities", "Improve software development"], "answer": "Enable resource sharing and data communication"},
        {"question": "Which device connects multiple networks and directs data packets between them?", "urdu_question": "کون سا آلہ متعدد نیٹ ورکس کو جوڑتا ہے اور ان کے درمیان ڈیٹا پیکٹ بھیجتا ہے؟", "options": ["Switch", "Hub", "Router", "Modem"], "answer": "Router"},
        {"question": "Which layer of the OSI model is responsible for node-to-node data transfer?", "urdu_question": "OSI ماڈل کی کون سی تہہ نوڈ-ٹو-نوڈ ڈیٹا کی منتقلی کے لیے ذمہ دار ہے؟", "options": ["Physical Layer", "Data Link Layer", "Network Layer", "Transport Layer"], "answer": "Data Link Layer"},
        {"question": "What is the function of the Domain Name System (DNS)?", "urdu_question": "ڈومین نیم سسٹم (DNS) کا کیا کام ہے؟", "options": ["Assign IP addresses dynamically", "Translate domain names to IP addresses", "Secure data communication", "Monitor network traffic"], "answer": "Translate domain names to IP addresses"},
        {"question": "Which transmission method uses a dedicated communication path?", "urdu_question": "ڈیٹا کی ترسیل کا کون سا طریقہ ایک وقف شدہ مواصلاتی راستہ استعمال کرتا ہے؟", "options": ["Packet Switching", "Circuit Switching", "Full-Duplex", "Half-Duplex"], "answer": "Circuit Switching"},
        {"question": "What is encapsulation in network communication?", "urdu_question": "نیٹ ورک مواصلات میں انکیپسولیشن کیا ہے؟", "options": ["Converting data into a secure format", "Wrapping data with protocol information", "Monitoring network traffic", "Translating domain names"], "answer": "Wrapping data with protocol information"},
        {"question": "Which protocol ensures reliable data transfer in the TCP/IP model?", "urdu_question": "TCP/IP ماڈل میں کون سا پروٹوکول قابل اعتماد ڈیٹا کی منتقلی کو یقینی بناتا ہے؟", "options": ["HTTP", "FTP", "TCP", "UDP"], "answer": "TCP"},
        {"question": "What is the main purpose of a firewall in network security?", "urdu_question": "نیٹ ورک سیکیورٹی میں فائر وال کا بنیادی مقصد کیا ہے؟", "options": ["Convert data into a secure format", "Monitor and control network traffic", "Assign IP addresses", "Translate domain names"], "answer": "Monitor and control network traffic"},
        {"question": "Which network topology connects all devices to a central hub?", "urdu_question": "کون سی نیٹ ورک ٹوپولوجی تمام آلات کو ایک مرکزی مرکز سے جوڑتی ہے؟", "options": ["Ring", "Mesh", "Bus", "Star"], "answer": "Star"},
        {"question": "What is a key benefit of using computer networks in businesses?", "urdu_question": "کاروبار میں کمپیوٹر نیٹ ورکس کے استعمال کا ایک اہم فائدہ کیا ہے؟", "options": ["Increased computational power", "Efficient resource sharing", "Better graphics", "Offline data access"], "answer": "Efficient resource sharing"},
        {"question": "In data communication, what is the 'Sender'?", "urdu_question": "ڈیٹا مواصلات میں 'سینڈر' کیا ہے؟", "options": ["The device that receives data", "The communication path", "The device that sends the data", "The set of rules"], "answer": "The device that sends the data"},
        {"question": "A set of rules that governs data communication is called a:", "urdu_question": "ڈیٹا مواصلات کو کنٹرول کرنے والے قوانین کا مجموعہ کیا کہلاتا ہے؟", "options": ["Medium", "Message", "Protocol", "Router"], "answer": "Protocol"},
        {"question": "Which of these is a physical medium for data transmission?", "urdu_question": "ان میں سے کون سا ڈیٹا کی ترسیل کے لیے ایک طبعی ذریعہ ہے؟", "options": ["HTTP", "Wi-Fi signal", "Ethernet cable", "IP Address"], "answer": "Ethernet cable"},
        {"question": "A switch operates at which layer of the OSI model?", "urdu_question": "ایک سوئچ OSI ماڈل کی کس تہہ پر کام کرتا ہے؟", "options": ["Layer 1 (Physical)", "Layer 2 (Data Link)", "Layer 3 (Network)", "Layer 4 (Transport)"], "answer": "Layer 2 (Data Link)"},
        {"question": "What type of address does a switch use to forward data?", "urdu_question": "سوئچ ڈیٹا بھیجنے کے لیے کس قسم کا ایڈریس استعمال کرتا ہے؟", "options": ["IP Address", "MAC Address", "Port Number", "Domain Name"], "answer": "MAC Address"},
        {"question": "An Access Point (AP) is used to connect ____ devices to a wired network.", "urdu_question": "ایک ایکسیس پوائنٹ (AP) ____ آلات کو ایک وائرڈ نیٹ ورک سے جوڑنے کے لیے استعمال ہوتا ہے۔", "options": ["Only computers", "Only printers", "Wireless", "USB"], "answer": "Wireless"},
        {"question": "In which topology does a single cable failure bring down the entire network?", "urdu_question": "کس ٹوپولوجی میں ایک ہی کیبل کی ناکامی پورے نیٹ ورک کو بند کر دیتی ہے؟", "options": ["Star", "Mesh", "Bus", "Ring"], "answer": "Bus"},
        {"question": "Which topology offers the highest redundancy and reliability?", "urdu_question": "کون سی ٹوپولوجی سب سے زیادہ فالتو پن اور قابل اعتمادی پیش کرتی ہے؟", "options": ["Bus", "Star", "Ring", "Mesh"], "answer": "Mesh"},
        {"question": "Walkie-talkies are an example of which communication mode?", "urdu_question": "واکی ٹاکی کس مواصلاتی موڈ کی مثال ہیں؟", "options": ["Simplex", "Half-Duplex", "Full-Duplex", "Multiplex"], "answer": "Half-Duplex"},
        {"question": "A telephone conversation is an example of ____ communication.", "urdu_question": "ایک ٹیلی فون گفتگو ____ مواصلات کی مثال ہے۔", "options": ["Simplex", "Half-Duplex", "Full-Duplex", "Complex"], "answer": "Full-Duplex"},
        {"question": "Which OSI layer deals with cables, connectors, and electrical signals?", "urdu_question": "کون سی OSI تہہ کیبلز، کنیکٹرز، اور برقی سگنلز سے متعلق ہے؟", "options": ["Data Link Layer", "Network Layer", "Physical Layer", "Transport Layer"], "answer": "Physical Layer"},
        {"question": "IP addresses are handled at which OSI layer?", "urdu_question": "IP ایڈریسز کو کس OSI تہہ پر سنبھالا جاتا ہے؟", "options": ["Layer 2", "Layer 3", "Layer 4", "Layer 7"], "answer": "Layer 3"},
        {"question": "Which protocol provides a faster, but less reliable, data transfer?", "urdu_question": "کون سا پروٹوکول تیز، لیکن کم قابل اعتماد، ڈیٹا کی منتقلی فراہم کرتا ہے؟", "options": ["TCP", "UDP", "HTTP", "FTP"], "answer": "UDP"},
        {"question": "Transforming data into a secure, unreadable format is called:", "urdu_question": "ڈیٹا کو ایک محفوظ، ناقابل مطالعہ فارمیٹ میں تبدیل کرنا کیا کہلاتا ہے؟", "options": ["Encryption", "Decryption", "Authentication", "Firewalling"], "answer": "Encryption"},
        {"question": "A network covering a small area like a home or office is a:", "urdu_question": "ایک گھر یا دفتر جیسے چھوٹے علاقے پر محیط نیٹ ورک کیا کہلاتا ہے؟", "options": ["WAN", "MAN", "LAN", "PAN"], "answer": "LAN"},
        {"question": "The Internet is the largest example of a:", "urdu_question": "انٹرنیٹ کس کی سب سے بڑی مثال ہے؟", "options": ["LAN", "WAN", "MAN", "CAN"], "answer": "WAN"},
        {"question": "What does DHCP stand for?", "urdu_question": "DHCP کا کیا مطلب ہے؟", "options": ["Dynamic Host Configuration Protocol", "Domain Host Control Protocol", "Data Host Configuration Protocol", "Dynamic HTTP Configuration Protocol"], "answer": "Dynamic Host Configuration Protocol"},
        {"question": "Which of these is a common threat to network security?", "urdu_question": "ان میں سے کون سا نیٹ ورک سیکیورٹی کے لیے ایک عام خطرہ ہے؟", "options": ["Slow internet speed", "Phishing", "Low storage space", "Outdated browser"], "answer": "Phishing"},
        {"question": "A network that connects devices within a university campus is a:", "urdu_question": "ایک یونیورسٹی کیمپس کے اندر آلات کو جوڑنے والا نیٹ ورک کیا کہلاتا ہے؟", "options": ["PAN", "LAN", "MAN", "CAN"], "answer": "CAN"},
        {"question": "The process of converting encrypted data back to its original form is:", "urdu_question": "خفیہ کردہ ڈیٹا کو اس کی اصل شکل میں واپس تبدیل کرنے کا عمل کیا ہے؟", "options": ["Encoding", "Decryption", "Firewalling", "Switching"], "answer": "Decryption"},
        {"question": "What is the primary function of a router's routing table?", "urdu_question": "راؤٹر کی روٹنگ ٹیبل کا بنیادی کام کیا ہے؟", "options": ["To store user passwords", "To list all devices on the network", "To decide the best path for data packets", "To block viruses"], "answer": "To decide the best path for data packets"},
        {"question": "In a Star topology, all devices connect to a:", "urdu_question": "اسٹار ٹوپولوجی میں، تمام آلات کس سے جڑتے ہیں؟", "options": ["Single central cable", "Central switch or hub", "Circular ring", "Every other device"], "answer": "Central switch or hub"},
        {"question": "A keyboard sending input to a computer is an example of ____ communication.", "urdu_question": "کمپیوٹر کو ان پٹ بھیجنے والا کی بورڈ ____ مواصلات کی مثال ہے۔", "options": ["Simplex", "Half-Duplex", "Full-Duplex", "Broadcast"], "answer": "Simplex"},
        {"question": "Which OSI layer is closest to the end user?", "urdu_question": "کون سی OSI تہہ آخری صارف کے سب سے قریب ہے؟", "options": ["Physical Layer", "Session Layer", "Application Layer", "Presentation Layer"], "answer": "Application Layer"},
        {"question": "An IPv4 address consists of how many bits?", "urdu_question": "ایک IPv4 ایڈریس کتنے بٹس پر مشتمل ہوتا ہے؟", "options": ["32 bits", "64 bits", "128 bits", "16 bits"], "answer": "32 bits"},
        {"question": "An IPv6 address was developed to solve the problem of:", "urdu_question": "IPv6 ایڈریس کس مسئلے کو حل کرنے کے لیے تیار کیا گیا تھا؟", "options": ["Slow internet speeds", "Depletion of IPv4 addresses", "Network security", "Wireless connectivity"], "answer": "Depletion of IPv4 addresses"},
        {"question": "What is the function of an antivirus software?", "urdu_question": "اینٹی وائرس سافٹ ویئر کا کیا کام ہے؟", "options": ["To speed up the computer", "To detect and remove malicious software", "To backup files", "To create firewalls"], "answer": "To detect and remove malicious software"},
        {"question": "A Bluetooth connection between a phone and headset is an example of a:", "urdu_question": "فون اور ہیڈسیٹ کے درمیان بلوٹوتھ کنکشن کس کی مثال ہے؟", "options": ["LAN", "WAN", "MAN", "PAN"], "answer": "PAN"},
        {"question": "The World Wide Web (WWW) was invented by:", "urdu_question": "ورلڈ وائڈ ویب (WWW) کس نے ایجاد کی تھی؟", "options": ["Bill Gates", "Steve Jobs", "Tim Berners-Lee", "John McCarthy"], "answer": "Tim Berners-Lee"},
        {"question": "Which of these is NOT a primary component of a computer network system?", "urdu_question": "ان میں سے کون سا کمپیوٹر نیٹ ورک سسٹم کا بنیادی جزو نہیں ہے؟", "options": ["Nodes", "Links", "CPU Speed", "Routers"], "answer": "CPU Speed"},
        {"question": "What is the term for devices connected to a network, like computers and printers?", "urdu_question": "نیٹ ورک سے جڑے آلات، جیسے کمپیوٹرز اور پرنٹرز، کے لیے کیا اصطلاح استعمال ہوتی ہے؟", "options": ["Links", "Nodes", "Packets", "Protocols"], "answer": "Nodes"},
        {"question": "The 'message' in data communication refers to:", "urdu_question": "ڈیٹا مواصلات میں 'پیغام' سے کیا مراد ہے؟", "options": ["The sender device", "The receiver device", "The data being communicated", "The communication path"], "answer": "The data being communicated"},
        {"question": "A device that connects multiple nodes within a single network is a:", "urdu_question": "ایک آلہ جو ایک ہی نیٹ ورک کے اندر متعدد نوڈز کو جوڑتا ہے، وہ کیا ہے؟", "options": ["Router", "Modem", "Switch", "Server"], "answer": "Switch"},
        {"question": "SIM in a SIM card stands for:", "urdu_question": "سم کارڈ میں SIM کا کیا مطلب ہے؟", "options": ["Subscriber Identity Module", "System Information Manager", "Secure Internet Module", "Single Identity Marker"], "answer": "Subscriber Identity Module"},
        {"question": "In a Ring topology, data travels in:", "urdu_question": "رنگ ٹوپولوجی میں، ڈیٹا کس سمت میں سفر کرتا ہے؟", "options": ["One direction", "Both directions simultaneously", "Random directions", "To a central hub first"], "answer": "One direction"},
        {"question": "Which OSI layer handles data encryption and compression?", "urdu_question": "کون سی OSI تہہ ڈیٹا کی خفیہ کاری اور کمپریشن کو سنبھالتی ہے؟", "options": ["Application Layer", "Presentation Layer", "Session Layer", "Transport Layer"], "answer": "Presentation Layer"},
        {"question": "Which protocol is used for sending emails?", "urdu_question": "ای میل بھیجنے کے لیے کون سا پروٹوکول استعمال ہوتا ہے؟", "options": ["HTTP", "FTP", "SMTP", "TCP"], "answer": "SMTP"},
        {"question": "A 'Man-in-the-Middle' attack is a threat to:", "urdu_question": "'مین-ان-دی-مڈل' حملہ کس کے لیے ایک خطرہ ہے؟", "options": ["Network Speed", "Network Security", "Data Storage", "Hardware Integrity"], "answer": "Network Security"},
        {"question": "A network spanning a city is called a:", "urdu_question": "ایک شہر پر محیط نیٹ ورک کیا کہلاتا ہے؟", "options": ["LAN", "PAN", "MAN", "WAN"], "answer": "MAN"},
        {"question": "Hospitals using Electronic Health Records (EHR) is an application of networks in:", "urdu_question": "ہسپتالوں کا الیکٹرانک ہیلتھ ریکارڈز (EHR) استعمال کرنا کس شعبے میں نیٹ ورکس کا اطلاق ہے؟", "options": ["Business", "Education", "Healthcare", "Transportation"], "answer": "Healthcare"},
        {"question": "Which technology allows multiple nodes to share a single communication link?", "urdu_question": "کون سی ٹیکنالوجی متعدد نوڈز کو ایک ہی مواصلاتی لنک کا اشتراک کرنے کی اجازت دیتی ہے؟", "options": ["Switching", "Routing", "Layering", "Broadcasting"], "answer": "Switching"},
        {"question": "HTTP is the protocol used for:", "urdu_question": "HTTP کس کے لیے استعمال ہونے والا پروٹوکول ہے؟", "options": ["File transfers", "Web communications", "Sending emails", "Secure connections"], "answer": "Web communications"},
        {"question": "What does TCP stand for?", "urdu_question": "TCP کا کیا مطلب ہے؟", "options": ["Transfer Control Protocol", "Transmission Control Protocol", "Transport Connection Protocol", "Telecommunication Control Protocol"], "answer": "Transmission Control Protocol"},
        {"question": "An IPv6 address is how many bits long?", "urdu_question": "ایک IPv6 ایڈریس کتنے بٹس لمبا ہوتا ہے؟", "options": ["16", "32", "64", "128"], "answer": "128"},
        {"question": "Denial of Service (DoS) attacks aim to:", "urdu_question": "ڈینائل آف سروس (DoS) حملوں کا مقصد کیا ہوتا ہے؟", "options": ["Steal data", "Make a network unavailable", "Install malware", "Modify data"], "answer": "Make a network unavailable"},
        {"question": "Which OSI layer establishes, maintains, and terminates connections?", "urdu_question": "کون سی OSI تہہ کنکشن قائم کرتی، برقرار رکھتی اور ختم کرتی ہے؟", "options": ["Session Layer", "Presentation Layer", "Application Layer", "Network Layer"], "answer": "Session Layer"},
        {"question": "The connections between nodes in a network are called:", "urdu_question": "نیٹ ورک میں نوڈز کے درمیان رابطوں کو کیا کہا جاتا ہے؟", "options": ["Protocols", "Links", "Packets", "Servers"], "answer": "Links"},
        {"question": "Which component is NOT part of the five basic components of data communication?", "urdu_question": "کون سا جزو ڈیٹا مواصلات کے پانچ بنیادی اجزاء کا حصہ نہیں ہے؟", "options": ["Sender", "Receiver", "Message", "Network Topology"], "answer": "Network Topology"},
        {"question": "What automatically assigns an IP address to a device connecting to a network?", "urdu_question": "نیٹ ورک سے جڑنے والے آلے کو خود بخود IP ایڈریس کون تفویض کرتا ہے؟", "options": ["DNS", "DHCP", "TCP", "HTTP"], "answer": "DHCP"},
        {"question": "In the OSI model, 'layering' refers to:", "urdu_question": "OSI ماڈل میں، 'لیئرنگ' سے کیا مراد ہے؟", "options": ["Connecting devices in a stack", "Dividing network communication into 7 distinct functions", "Encrypting data", "Using multiple cables"], "answer": "Dividing network communication into 7 distinct functions"},
        {"question": "Which of these is an example of a networking device?", "urdu_question": "ان میں سے کون سا ایک نیٹ ورکنگ ڈیوائس کی مثال ہے؟", "options": ["Monitor", "Keyboard", "Router", "CPU"], "answer": "Router"},
        {"question": "Which topology requires terminators at both ends of the main cable?", "urdu_question": "کس ٹوپولوجی کو مرکزی کیبل کے دونوں سروں پر ٹرمینیٹرز کی ضرورت ہوتی ہے؟", "options": ["Star", "Bus", "Ring", "Mesh"], "answer": "Bus"},
        {"question": "What is the primary disadvantage of a Ring topology?", "urdu_question": "رنگ ٹوپولوجی کا بنیادی نقصان کیا ہے؟", "options": ["It is very expensive", "A single break can disable the entire network", "It is slow", "It requires a central server"], "answer": "A single break can disable the entire network"},
        {"question": "A television broadcast is an example of which communication mode?", "urdu_question": "ٹیلی ویژن کی نشریات کس مواصلاتی موڈ کی مثال ہے؟", "options": ["Simplex", "Half-Duplex", "Full-Duplex", "Point-to-Point"], "answer": "Simplex"},
        {"question": "Which OSI layer ensures error-free transmission between two connected nodes?", "urdu_question": "کون سی OSI تہہ دو جڑے ہوئے نوڈز کے درمیان غلطی سے پاک ترسیل کو یقینی بناتی ہے؟", "options": ["Physical", "Data Link", "Network", "Transport"], "answer": "Data Link"},
        {"question": "Using Google Drive for a team project is an example of which network objective?", "urdu_question": "ٹیم پروجیکٹ کے لیے گوگل ڈرائیو کا استعمال کس نیٹ ورک مقصد کی مثال ہے؟", "options": ["Resource Sharing", "Data Communication", "Connectivity and Collaboration", "Network Security"], "answer": "Connectivity and Collaboration"},
        {"question": "What is the primary function of a packet in data transmission?", "urdu_question": "ڈیٹا کی ترسیل میں پیکٹ کا بنیادی کام کیا ہے؟", "options": ["To carry the entire data file at once", "To carry a small piece of data and addressing information", "To encrypt the connection", "To manage network topology"], "answer": "To carry a small piece of data and addressing information"},
        {"question": "A firewall acts like a _____ for a network.", "urdu_question": "فائر وال نیٹ ورک کے لیے _____ کی طرح کام کرتی ہے۔", "options": ["Speed booster", "Data storage", "Security checkpoint", "Signal amplifier"], "answer": "Security checkpoint"},
        {"question": "Which protocol would a web browser use to request a webpage?", "urdu_question": "ویب براؤزر ویب پیج کی درخواست کے لیے کون سا پروٹوکول استعمال کرے گا؟", "options": ["SMTP", "FTP", "HTTP", "DHCP"], "answer": "HTTP"},
        {"question": "The process of a switch learning MAC addresses of connected devices is called:", "urdu_question": "سوئچ کا جڑے ہوئے آلات کے میک ایڈریسز سیکھنے کا عمل کیا کہلاتا ہے؟", "options": ["Routing", "Broadcasting", "Learning", "Filtering"], "answer": "Learning"},
        {"question": "What is the most significant advantage of a mesh topology?", "urdu_question": "میش ٹوپولوجی کا سب سے اہم فائدہ کیا ہے؟", "options": ["Low cost", "Easy setup", "High reliability due to multiple paths", "Fast speed on a single path"], "answer": "High reliability due to multiple paths"},
        {"question": "Which OSI layer is responsible for flow control and error checking for the entire message?", "urdu_question": "کون سی OSI تہہ پورے پیغام کے لیے فلو کنٹرول اور غلطی کی جانچ کے لیے ذمہ دار ہے؟", "options": ["Data Link Layer", "Network Layer", "Transport Layer", "Session Layer"], "answer": "Transport Layer"},
        {"question": "What was the precursor to the modern internet?", "urdu_question": "جدید انٹرنیٹ کا پیشرو کیا تھا؟", "options": ["Ethernet", "ARPANET", "Telnet", "NSFNET"], "answer": "ARPANET"},
        {"question": "When you send data, it gets broken down into smaller pieces called:", "urdu_question": "جب آپ ڈیٹا بھیجتے ہیں، تو یہ چھوٹے ٹکڑوں میں ٹوٹ جاتا ہے جنہیں کہا جاتا ہے:", "options": ["Frames", "Bits", "Packets", "Bytes"], "answer": "Packets"},
        {"question": "Sharing a single printer among multiple computers in an office is an example of:", "urdu_question": "دفتر میں متعدد کمپیوٹرز کے درمیان ایک ہی پرنٹر کا اشتراک کرنا کس کی مثال ہے؟", "options": ["Resource Sharing", "Data Encryption", "Network Topology", "Broadcasting"], "answer": "Resource Sharing"},
        {"question": "What connects wireless devices to a wired network?", "urdu_question": "وائرلیس آلات کو وائرڈ نیٹ ورک سے کیا جوڑتا ہے؟", "options": ["Router", "Switch", "Hub", "Access Point"], "answer": "Access Point"},
        {"question": "If one link fails in a mesh network, data can be:", "urdu_question": "اگر میش نیٹ ورک میں ایک لنک ناکام ہوجاتا ہے، تو ڈیٹا کو کیا کیا جاسکتا ہے؟", "options": ["Lost forever", "Rerouted through other links", "Sent to a backup server", "Stored until the link is fixed"], "answer": "Rerouted through other links"},
        {"question": "The first message sent over the ARPANET was intended to be 'LOGIN' but was cut short to:", "urdu_question": "ARPANET پر بھیجا گیا پہلا پیغام 'LOGIN' ہونا تھا لیکن اسے مختصر کرکے کیا کردیا گیا؟", "options": ["LOG", "LO", "L", "LOGI"], "answer": "LO"},
        {"question": "IP stands for:", "urdu_question": "IP کا کیا مطلب ہے؟", "options": ["Internal Protocol", "Internet Protocol", "Information Protocol", "Interface Protocol"], "answer": "Internet Protocol"},
        {"question": "Which of these is NOT a type of network based on geographical area?", "urdu_question": "ان میں سے کون سی جغرافیائی علاقے پر مبنی نیٹ ورک کی قسم نہیں ہے؟", "options": ["LAN", "WAN", "OSI", "MAN"], "answer": "OSI"},
        {"question": "A hub operates by ____ data to all connected devices.", "urdu_question": "ایک حب تمام جڑے ہوئے آلات پر ڈیٹا ____ کرکے کام کرتا ہے۔", "options": ["Filtering", "Routing", "Broadcasting", "Encrypting"], "answer": "Broadcasting"},
        {"question": "In a client-server model, the client ____ services.", "urdu_question": "کلائنٹ-سرور ماڈل میں، کلائنٹ خدمات ____ ہے۔", "options": ["provides", "requests", "stores", "ignores"], "answer": "requests"},
        {"question": "Which technology is used to represent a wired connection between nodes?", "urdu_question": "نوڈز کے درمیان وائرڈ کنکشن کی نمائندگی کے لیے کون سی ٹیکنالوجی استعمال ہوتی ہے؟", "options": ["Bluetooth", "Wi-Fi", "Infrared", "Ethernet"], "answer": "Ethernet"},
        {"question": "Which layer in the TCP/IP model corresponds to the top three layers of the OSI model?", "urdu_question": "TCP/IP ماڈل میں کون سی تہہ OSI ماڈل کی سب سے اوپر کی تین تہوں سے مطابقت رکھتی ہے؟", "options": ["Network Interface", "Internet", "Transport", "Application"], "answer": "Application"},
        {"question": "The physical arrangement of devices in a network is called:", "urdu_question": "نیٹ ورک میں آلات کی طبعی ترتیب کو کیا کہا جاتا ہے؟", "options": ["Protocol", "Topology", "Architecture", "Mode"], "answer": "Topology"},
        {"question": "Which of these is an example of a 'node'?", "urdu_question": "ان میں سے کون سا 'نوڈ' کی مثال ہے؟", "options": ["An Ethernet cable", "A smartphone", "A Wi-Fi signal", "A data packet"], "answer": "A smartphone"},
        {"question": "What is the main advantage of circuit switching?", "urdu_question": "سرکٹ سوئچنگ کا بنیادی فائدہ کیا ہے؟", "options": ["It is very efficient for bursty data", "It provides a dedicated, reliable connection", "It is very cheap", "It does not require a connection setup"], "answer": "It provides a dedicated, reliable connection"},
        {"question": "What is the main disadvantage of packet switching?", "urdu_question": "پیکٹ سوئچنگ کا بنیادی نقصان کیا ہے؟", "options": ["It is not efficient for bursty data", "It requires a dedicated path", "Packets can arrive out of order", "It is very slow"], "answer": "Packets can arrive out of order"},
        {"question": "Which protocol is connectionless?", "urdu_question": "کون سا پروٹوکول کنکشن لیس ہے؟", "options": ["TCP", "UDP", "HTTP", "SMTP"], "answer": "UDP"},
        {"question": "The process of adding headers and trailers to data as it passes down the OSI layers is:", "urdu_question": "OSI تہوں سے نیچے جاتے ہوئے ڈیٹا میں ہیڈرز اور ٹریلرز شامل کرنے کا عمل کیا ہے؟", "options": ["Segmentation", "Encapsulation", "Decapsulation", "Assembly"], "answer": "Encapsulation"},
        {"question": "Passwords and authentication are methods used for:", "urdu_question": "پاس ورڈز اور تصدیق کے طریقے کس لیے استعمال ہوتے ہیں؟", "options": ["Increasing network speed", "Controlling access to network resources", "Data compression", "Translating domain names"], "answer": "Controlling access to network resources"},
        {"question": "Which technology uses radio waves to transmit data wirelessly?", "urdu_question": "کون سی ٹیکنالوجی وائرلیس طور پر ڈیٹا منتقل کرنے کے لیے ریڈیو لہروں کا استعمال کرتی ہے؟", "options": ["Ethernet", "Fiber Optic", "Coaxial Cable", "Wi-Fi"], "answer": "Wi-Fi"},
        {"question": "The term 'host' in networking refers to:", "urdu_question": "نیٹ ورکنگ میں 'میزبان' کی اصطلاح سے کیا مراد ہے؟", "options": ["A networking device like a router", "Any end device connected to the network", "A type of server", "The central cable in a bus topology"], "answer": "Any end device connected to the network"},
        {"question": "What is the main purpose of the Presentation Layer in the OSI model?", "urdu_question": "OSI ماڈل میں پریزنٹیشن لیئر کا بنیادی مقصد کیا ہے؟", "options": ["To manage user sessions", "To handle data formatting, encryption, and compression", "To route packets between networks", "To provide physical connectivity"], "answer": "To handle data formatting, encryption, and compression"}
    ];
    
    // --- State and DOM Elements ---
    let phoneRecords = JSON.parse(localStorage.getItem('phoneRecords')) || [];
    let questions = [];
    let current_question_index = 0;
    let score = 0;
    let correctAnswers = 0;
    let incorrectAnswers = 0;
    let userName = '';
    let userDetail = '';
    let userPhone = '';
    let timerId = null;

    const allScreens = document.querySelectorAll('.screen');
    const loginScreen = document.getElementById('login-screen');
    const quizScreen = document.getElementById('quiz-screen');
    const resultsScreen = document.getElementById('results-screen');
    
    const nameEntry = document.getElementById('name-entry');
    const detailEntry = document.getElementById('detail-entry');
    const phoneEntry = document.getElementById('phone-entry');
    const startQuizBtn = document.getElementById('start-quiz-btn');
    
    const welcomeText = document.querySelector('.welcome-text');
    const progressLabel = document.getElementById('progress-label');
    const scoreLabel = document.getElementById('score-label');
    const questionEng = document.getElementById('question-eng');
    const questionUrdu = document.getElementById('question-urdu');
    const optionsContainer = document.getElementById('options-container');
    const feedbackLabel = document.getElementById('feedback-label');

    const resultsSummary = document.getElementById('results-summary');
    const playAgainBtn = document.getElementById('play-again-btn');
    const mainMenuBtn = document.getElementById('main-menu-btn');
    
    const recordModal = document.getElementById('record-modal');
    const viewRecordBtn = document.getElementById('view-record-btn');
    const closeBtn = recordModal.querySelector('.close-button');
    const recordDetails = document.getElementById('record-details');
    const printRecordBtn = document.getElementById('print-record-btn');
    
    const sidebarUnlockView = document.getElementById('sidebar-unlock-view');
    const sidebarContentView = document.getElementById('sidebar-content-view');
    const unlockRecordsBtn = document.getElementById('unlock-records-btn');
    const adminPasswordInput = document.getElementById('admin-password');
    const backToMenuBtn = document.getElementById('back-to-menu-btn');

    // --- Core Functions ---
    
    function shuffleArray(array) {
        return [...array].sort(() => Math.random() - 0.5);
    }

    function showScreen(screen) {
        allScreens.forEach(s => s.classList.remove('active'));
        screen.classList.add('active');
    }
    
    function validateForm() {
        const isNameValid = nameEntry.value.trim() !== '';
        const isDetailValid = detailEntry.value.trim() !== '';
        const isPhoneValid = /^\d{11}$/.test(phoneEntry.value.trim());
        
        startQuizBtn.disabled = !(isNameValid && isDetailValid && isPhoneValid);
    }

    function startQuiz() {
        userName = nameEntry.value.trim();
        userDetail = detailEntry.value.trim();
        userPhone = phoneEntry.value.trim(); 

        const record = { name: userName, phone: userPhone, date: new Date().toLocaleDateString() };
        phoneRecords.push(record);
        localStorage.setItem('phoneRecords', JSON.stringify(phoneRecords));
        if (!sidebarContentView.classList.contains('hidden')) {
            loadRecordsToSidebar();
        }
        
        current_question_index = 0;
        score = 0;
        correctAnswers = 0;
        incorrectAnswers = 0;
        questions = shuffleArray(questions_data);
        
        welcomeText.textContent = `Welcome, ${userName}!`;
        scoreLabel.textContent = `Score: ${score}`;
        
        // UPDATED: Set Chapter 6 titles
        document.querySelector('.subtitle').textContent = 'Chapter 6: Introduction to Computer Networks';
        document.querySelector('.quiz-title').textContent = 'Chapter 6 Quiz';
        
        showScreen(quizScreen);
        displayQuestion();
    }

    function displayQuestion() {
        clearTimeout(timerId);
        feedbackLabel.innerHTML = "";
        optionsContainer.innerHTML = "";

        if (current_question_index < questions.length) {
            const q_data = questions[current_question_index];
            progressLabel.textContent = `Question: ${current_question_index + 1} / ${questions.length}`;
            questionEng.textContent = q_data.question;
            questionUrdu.textContent = q_data.urdu_question;

            const shuffledOptions = shuffleArray(q_data.options);

            shuffledOptions.forEach(option => {
                const button = document.createElement('button');
                button.className = 'option-button';
                button.textContent = option;
                button.addEventListener('click', () => selectAnswer(button, q_data.answer));
                optionsContainer.appendChild(button);
            });
        } else {
            showResults();
        }
    }

    function selectAnswer(selectedButton, correctAnswer) {
        document.querySelectorAll('.option-button').forEach(btn => btn.disabled = true);

        if (selectedButton.textContent === correctAnswer) {
            score++;
            correctAnswers++;
            selectedButton.classList.add('correct');
            feedbackLabel.innerHTML = `<span style="color: var(--correct-color);">Correct! (درست)</span>`;
        } else {
            incorrectAnswers++;
            selectedButton.classList.add('wrong');
            feedbackLabel.innerHTML = `<span style="color: var(--wrong-color);">Wrong! (غلط)</span><br><span style="color: var(--primary-text);">Correct was: ${correctAnswer}</span>`;
            document.querySelectorAll('.option-button').forEach(btn => {
                if (btn.textContent === correctAnswer) {
                    btn.classList.add('correct');
                }
            });
        }
        scoreLabel.textContent = `Score: ${score}`;
        timerId = setTimeout(nextQuestion, 2500);
    }
    
    function nextQuestion() {
        current_question_index++;
        displayQuestion();
    }

    function showResults() {
        const percentage = (score / questions.length) * 100;
        resultsSummary.innerHTML = `
            You answered ${score} out of ${questions.length} questions correctly.<br>
            <span class="urdu">آپ نے ${questions.length} میں سے ${score} سوالات کے صحیح جواب دیے۔</span><br>
            <strong>Final Score: ${percentage.toFixed(2)}%</strong>
        `;
        showScreen(resultsScreen);
    }

    function showLoginScreen() {
        nameEntry.value = "";
        detailEntry.value = "";
        phoneEntry.value = "";
        startQuizBtn.disabled = true;
        // UPDATED: Set Chapter 6 title
        document.querySelector('.subtitle').textContent = 'Chapter 6: Introduction to Computer Networks';
        showScreen(loginScreen);
    }

    function showPlayerRecordModal() {
        const totalAttempted = current_question_index;
        const percentage = (totalAttempted > 0) ? (score / totalAttempted) * 100 : 0;
        
        recordDetails.innerHTML = `
            <p><strong>Name (نام):</strong> ${userName}</p>
            <p><strong>Class/Roll No (کلاس/رول نمبر):</strong> ${userDetail}</p>
            <p><strong>Phone No (فون نمبر):</strong> ${userPhone}</p>
            <p><strong>Attempted (حل شدہ سوالات):</strong> ${totalAttempted}</p>
            <p class="correct"><strong>Correct (درست جوابات):</strong> ${correctAnswers}</p>
            <p class="wrong"><strong>Incorrect (غلط جوابات):</strong> ${incorrectAnswers}</p>
            <p><strong>Score (اسکور):</strong> ${score}</p>
            <p class="percentage"><strong>Percentage (فیصد):</strong> ${percentage.toFixed(2)}%</p>
        `;
        recordModal.style.display = "flex";
    }

    function printRecord() {
        const recordText = `Name: ${userName}\nClass/Roll No: ${userDetail}\nPhone No: ${userPhone}\n${recordDetails.innerText}`;
        // UPDATED: Set Chapter 6 title for print
        const blob = new Blob([`Shaheen School & Coaching Center\n--- Player Quiz Record ---\nChapter 6: Introduction to Computer Networks\n\n${recordText}`], { type: 'text/plain' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = `${userName}_ch6_quiz_record.txt`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(a.href);
    }

    function loadRecordsToSidebar() {
        sidebarContentView.innerHTML = '';
        if (phoneRecords.length === 0) {
            sidebarContentView.innerHTML = "<p>No records yet.</p>";
        } else {
            [...phoneRecords].reverse().forEach(record => {
                const item = document.createElement('div');
                item.className = 'sidebar-record';
                item.textContent = `${record.name} - ${record.phone}`;
                sidebarContentView.appendChild(item);
            });
        }
    }
    
    // Event Listeners
    nameEntry.addEventListener('input', validateForm);
    detailEntry.addEventListener('input', validateForm);
    phoneEntry.addEventListener('input', validateForm);
    
    startQuizBtn.addEventListener('click', startQuiz);
    playAgainBtn.addEventListener('click', startQuiz);
    mainMenuBtn.addEventListener('click', showLoginScreen);
    
    viewRecordBtn.addEventListener('click', showPlayerRecordModal);
    closeBtn.addEventListener('click', () => recordModal.style.display = 'none');
    printRecordBtn.addEventListener('click', printRecord);
    
    backToMenuBtn.addEventListener('click', showLoginScreen);
    
    unlockRecordsBtn.addEventListener('click', () => {
        if (adminPasswordInput.value === '521') {
            sidebarUnlockView.classList.add('hidden');
            sidebarContentView.classList.remove('hidden');
            loadRecordsToSidebar();
            sessionStorage.setItem('adminUnlocked', 'true');
        } else {
            alert('Incorrect Password!');
            adminPasswordInput.value = '';
        }
    });

    window.addEventListener('click', (event) => {
        if (event.target == recordModal) {
            recordModal.style.display = 'none';
        }
    });

    // Initial load for sidebar
    if (sessionStorage.getItem('adminUnlocked') === 'true') {
        sidebarUnlockView.classList.add('hidden');
        sidebarContentView.classList.remove('hidden');
        loadRecordsToSidebar();
    }
});