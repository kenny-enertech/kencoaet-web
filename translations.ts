export type Language = 'KOR' | 'ENG';

export const translations = {
  KOR: {
    nav: {
      company: 'COMPANY',
      tech: 'TECHNOLOGY',
      solutions: 'SOLUTIONS',
      news: 'NEWSROOM',
      contact: 'CONTACT'
    },
    hero: {
      top: 'Aviation Evolution',
      title1: '항공우주 동력 및 시스템',
      title2: '토탈 솔루션 파트너',
      aerospace: '항공',
      defence: '방산',
      mobility: '모빌리티',
      ai: 'AI 진단',
      explore: 'Explore',
      vision: 'Vision',
      close: 'Close'
    },
    company: {
      label: "켄코아에너텍",
      label1: 'ABOUT US',
      ceoTitle: 'CEO Message',
      ceoSub: '항공우주와 에너지 산업을 잇는\n미래를 설계합니다.',
      ceoText: '켄코아에너텍은 항공우주 기술의 정밀함과 차세대 에너지 솔루션의 혁신성을 결합하여 UAM 시대를 선도하고 있습니다. 우리는 지속 가능한 비행 생태계를 구축하고, 인류의 이동 방식을 근본적으로 변화시키는 핵심 파트너가 될 것입니다.',
      visionLabel: 'Vision & Mission',
      visionTitle: '지속 가능한 우주 및 에너지 생태계 구축',
      historyTitle: '연혁',
      certsTitle: '인증 및 특허',
      certsDesc: '글로벌 표준에 부합하는 품질 및 안전 인증',
      c1: '연혁',
      c2: '성장 & 혁신',
      c3: '인증 및 특허',
      c4: '파트너'
    },
    cert: {
      title: '인증서',
      qms: '품질 경영 시스템',
      issueDate: '발행일: 2022년 12월 14일',
      expiryDate: '만료일: 2025년 12월 13일',
      identity: '인증 번호: 10488663',
      approvalTitle: '인증 승인서',
      certifyText: '다음 조직의 경영 시스템이 인증되었음을 증명합니다:',
      companyName: '켄코아에너텍 주식회사',
      address: '경기도 오산시 황새로 117 (오산사업장)',
      standardLabel: 'LRQA로부터 다음 표준에 대해 승인받았습니다:',
      equivalent: '본 경영 시스템은 AS9100D 및 ISO 9001:2015의 요구사항을 준수합니다.',
      accreditation: '본 인증은 AS9104/1:2012의 요구사항에 따라 수행되었습니다.',
      scopeLabel: '승인 범위:',
      scopeDesc: '항공우주, 방산 및 산업용 배터리 팩 및 관리 시스템(BMS)의 설계, 제조 및 서비스',
      sign: 'Chris Koci',
      manager: 'LRQA 미주 지역 운영 매니저'
    },
    tech: {
      label: '핵심 기술',
      title1: 'Professional',
      p1: '항공우주 엔지니어링',
      d1: '초정밀 가공 기술 및 항공 구조물 설계 역량',
      p2: '차세대 배터리',
      d2: '고에너지 밀도 솔루션 및 BMS(Battery Management System) 기술',
      p3: '열관리 시스템',
      d3: '극한 환경(우주/고온)에서의 열 제어 시스템',
      p4: 'R&D 센터',
      d4: '글로벌 경쟁력을 갖춘 전문 연구 인력 및 주요 과제 수행',
      researchTaskTitle: '주요 연구 과제',
      researchTaskDesc: 'UAM용 고밀도·고출력 일체형 배터리 팩 설계 및 고도화된 열폭주 방지 로직 개발',
      footer: 'Verification & Reliability'
    },
    solutions: {
      label: '사업 영역',
      title1: 'Our Solutions',
      overviewTitle: '혁신적인 배터리 기술로 미래 모빌리티의 기준을 세우다',
      overviewSub: '켄코아 에너텍은 항공우주급 안전성을 바탕으로 차세대 에너지 저장 장치(ESS)와\n지능형 배터리 관리 시스템(BMS) 솔루션을 제공합니다.',
      s1: '항공우주 배터리',
      t1: '국가 과제 및 체계 업체와의 협업을 통해\n검증된 국내 유일의 항공용 배터리 솔루션.',
      s2: '철도차량 배터리',
      t2: '국내외 주요 철도 차량 제조사에 공급되는\n고신뢰성 배터리 팩.',
      s3: '소형 전기 모빌리티',
      t3: '물류 및 서비스 시장을 선도하는\n소형 모빌리티 전동화 기술.',
      s4: '방산',
      t4: '방산용 전원 공급 장치 및\n극한 환경 대응 특수 배터리 솔루션.',
    },
    news: {
      label: '미디어 센터',
      title1: 'Newsroom',
      more: '전체 보기',
      all: '전체',
      cat1: '보도자료',
      cat2: '미디어 에셋',
      cat3: '전시회',
      cat4: '공지사항',
      back: '뉴스룸으로 돌아가기',
      contents: {
        n1: "켄코아에너텍은 경남형 미래항공산업 성과 공유 워크숍에 참석하여 차세대 AAM(Advanced Air Mobility)용 배터리 시스템의 개발 성과를 발표했습니다.",
        n2: "당사는 2025 K-UAM Confex에 참가하여 혁신적인 UAM용 동력 시스템 솔루션을 선보였습니다.",
        n3: "다비오와 켄코아에너텍은 미래 신산업인 UAM 분야의 혁신을 위해 전략적 업무협약(MOU)을 체결했습니다.",
        n4: "2022년 K-UAM Confex 참가를 통해 켄코아에너텍은 항공 전동화 솔루션 전문 기업으로서의 첫 발을 내디뎠습니다."
      }
    },
    contact: {
      label: '연락처',
      title1: 'CONTACT US',
      desc: '우리는 에너지의 미래를 선도하는 배터리팩 제조 스타트업입니다.\n파트너십 제휴부터 제품 문의, 그리고 혁신을 향한 여정에 함께할 인재까지, 여러분의 연락을 기다립니다.',
      email: 'Enertech@kencoaET.com',
      phone: '+82 70-4864-2694',
    },
    careers: {
      label: '인재 채용',
      title1: 'CAREERS',
      desc: '켄코아에너텍과 함께 비행의 미래를 설계할 열정적인 인재를 찾습니다.',
      process: '채용 프로세스',
      p1: '서류 전형',
      p2: '실무 면접',
      p3: '임원 면접',
      p4: '최종 합격'
    },
    ir: {
      label: '투자 정보',
      title1: 'IR CENTER',
      desc: '투명한 경영과 지속 가능한 성장을 통해 투자자 가치를 극대화합니다.',
      reports: '공시 및 보고서',
      financial: '재무 하이라이트'
    },
    brand: {
      label: '브랜드 자산',
      title1: 'BRAND ASSETS',
      desc: '켄코아에너텍의 시각적 정체성을 규정하는 브랜드 가이드와 자산을 다운로드하실 수 있습니다.',
      guide: '브랜드 가이드라인',
      download: '다운로드',
      logoVars: '로고 활용 가이드',
      colors: '브랜드 컬러',
      typography: '타이포그래피'
    },
    footer: {
      desc: '첨단 배터리 기술로 UAM 시대를 향한\n항공 전동화의 길을 개척합니다.',
      rights: '© 2026 KENCOA ENERTECH Co., Ltd. All rights reserved.',
      officeTitle: '연구소 및 공장',
      songdo: '송도 연구소(본사)',
      songdoAddr: '인천광역시 연수구 갯벌로 36, 항공우주산학융합원 550호',
      goyang: '고양 연구소',
      goyangAddr: '경기도 고양시 덕양구 화랑로 57-27, 고양드론앵커센터',
      factory: '오산사업장',
      factoryAddr: '경기도 오산시 황새로 117'
    },
    common: {
      label: 'Strategic Partnership',
      title1: 'READY TO POWER\nYOUR NEXT PROJECT?'
    }
  },
  ENG: {
    nav: {
      company: 'COMPANY',
      tech: 'TECHNOLOGY',
      solutions: 'SOLUTIONS',
      news: 'NEWSROOM',
      contact: 'CONTACT'
    },
    hero: {
      top: 'Aviation Evolution',
      title1: 'TOTAL SOLUTION PROVIDER IN',
      title2: 'AEROSPACE POWER & SYSTEM',
      aerospace: 'Aerospace',
      defence: 'Defence',
      mobility: 'Mobility',
      ai: 'AI Diagnostics',
      explore: 'Explore',
      vision: 'Vision',
      close: 'Close'
    },
    company: {
      label: "KENCOA ENERTECH",
      label1: 'ABOUT US',
      ceoTitle: 'CEO Message',
      ceoSub: 'Designing the future connecting Aerospace and Energy.',
      ceoText: 'Kencoa Enertech combines aerospace precision with next-gen energy innovation to lead the UAM era.',
      visionLabel: 'Vision & Mission',
      visionTitle: 'Building a Sustainable Space & Energy Ecosystem',
      historyTitle: 'History',
      certsTitle: 'Certifications',
      certsDesc: 'Quality and safety certifications meeting global standards',
      c1: 'HISTORY',
      c2: 'GROWTH & INNOVATION',
      c3: 'CERTIFICATIONS',
      c4: 'PARTNERS'
    },
    cert: {
      title: 'Certificate of Approval',
      qms: 'Quality Management System',
      issueDate: 'Current Issue Date: 14 December 2022',
      expiryDate: 'Expiry Date: 13 December 2025',
      identity: 'Certificate Identity Number: 10488663',
      approvalTitle: 'Certificate of Approval',
      certifyText: 'This is to certify that the Management System of:',
      companyName: 'KENCOA ENERTECH Co., Ltd.',
      address: '117, Hwangsae-ro, Osan-si, Gyeonggi-do, Republic of Korea',
      standardLabel: 'has been approved by LRQA to the following standards:',
      equivalent: 'The management system is in accordance with the requirements of AS9100D and ISO 9001:2015.',
      accreditation: 'This certification was conducted in accordance with the requirements of AS9104/1:2012.',
      scopeLabel: 'The scope of this approval is applicable to:',
      scopeDesc: 'Design, Manufacture and Service of Battery Packs and Management Systems for Aerospace, Defense and Industrial Applications.',
      sign: 'Chris Koci',
      manager: 'LRQA Americas Operations Manager'
    },
    tech: {
      label: 'Innovation',
      title1: 'Professional',
      p1: 'Aerospace Eng.',
      d1: 'Ultra-precision machining and airframe structure design',
      p2: 'Next-Gen Battery',
      d2: 'High-density solutions and advanced BMS technology',
      p3: 'Thermal Management',
      d3: 'Thermal control systems for extreme environments',
      p4: 'R&D Center',
      d4: 'World-class R&D personnel and strategic research projects',
      researchTaskTitle: 'Main Research Task',
      researchTaskDesc: 'High-Density & High-Power Integrated Battery Pack Design for UAM & Advanced Thermal Runaway Prevention Logic',
      footer: 'Verification & Reliability'
    },
    solutions: {
      label: 'Business',
      title1: 'Our Solutions',
      overviewTitle: 'Setting New Standards for Future Mobility with Innovative Battery Tech',
      overviewSub: 'Kencoa Enertech provides next-gen Energy Storage Systems (ESS)\nand intelligent Battery Management System (BMS) solutions.',
      s1: 'AEROSPACE',
      t1: 'Verified aviation battery solutions through collaboration with national projects.',
      s2: 'RAILWAY SYSTEMS',
      t2: 'High-reliability battery packs supplied to major railway manufacturers.',
      s3: 'LEV',
      t3: 'Small-scale mobility electrification technology leading the logistics markets.',
      s4: 'DEFENSE INDUSTRY',
      t4: 'Mission-critical power supplies and special battery solutions.',
    },
    news: {
      label: 'Media Center',
      title1: 'Newsroom',
      more: 'View All',
      all: 'All',
      cat1: 'Press',
      cat2: 'Media Assets',
      cat3: 'Exhibition',
      cat4: 'Notice',
      back: 'Back to Newsroom',
      contents: {
        n1: "Kencoa Enertech participated in the 2025 Gyeongnam Future Aviation Industry Workshop.",
        n2: "Kencoa Enertech participated in the 2025 K-UAM Confex.",
        n3: "Dabeeo and Kencoa Enertech signed a strategic MOU for innovation in the UAM industry.",
        n4: "Kencoa Enertech took its first step as a specialist in aviation electrification solutions."
      }
    },
    contact: {
      label: 'Reach Out',
      title1: 'CONTACT US',
      desc: "We are a battery pack manufacturing startup driving the future of energy.\nReach out to collaborate, inquire, or join our journey.",
      email: 'Enertech@kencoaET.com',
      phone: '+82 70-4864-2694',
    },
    careers: {
      label: 'Careers',
      title1: 'CAREERS',
      desc: 'We are looking for passionate talents to design the future of flight.',
      process: 'Recruitment Process',
      p1: 'Document Screening',
      p2: 'Working Interview',
      p3: 'Executive Interview',
      p4: 'Final Admission'
    },
    ir: {
      label: 'IR Center',
      title1: 'IR CENTER',
      desc: 'We maximize investor value through transparent management.',
      reports: 'Disclosure & Reports',
      financial: 'Financial Highlights'
    },
    brand: {
      label: 'Brand Assets',
      title1: 'BRAND ASSETS',
      desc: 'Download brand guidelines and assets of Kencoa Enertech.',
      guide: 'Brand Guidelines',
      download: 'Download',
      logoVars: 'Logo Variation Guide',
      colors: 'Brand Colors',
      typography: 'Typography'
    },
    footer: {
      desc: 'Pioneering flight electrification through\nadvanced battery tech for the UAM era.',
      rights: '© 2026 KENCOA ENERTECH Co., Ltd. All rights reserved.',
      officeTitle: 'Labs & Factories',
      songdo: 'Songdo Lab(HQ)',
      songdoAddr: '#550 Aerospace Convergence Institute, 36 Gaetbeol-ro, Yeonsu-gu, Incheon',
      goyang: 'Goyang Lab',
      goyangAddr: 'Goyang Drone Anchor Center, 57-27 Hwarang-ro, Deogyang-gu, Goyang-si, Gyeonggi-do',
      factory: 'Osan Factory',
      factoryAddr: '117 Hwangsae-ro, Osan-si, Gyeonggi-do'
    },
    common: {
      label: 'Strategic Partnership',
      title1: 'READY TO POWER\nYOUR NEXT PROJECT?'
    }    
  }
};