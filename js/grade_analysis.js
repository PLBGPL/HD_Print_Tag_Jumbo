// Grade Analysis และ Font Size Management System
// วิเคราะห์จากข้อมูล hdpe_pellet.js เพื่อจัดกลุ่ม Grade strings

import { hdpe_pellet_data } from './hdpe_pellet.js';

/**
 * วิเคราะห์ Grade strings จากข้อมูล
 */
function analyzeGradeStrings() {
  const gradeAnalysis = hdpe_pellet_data.pellets.map(pellet => ({
    grade: pellet.Grade,
    length: pellet.Grade.length,
    hasSlash: pellet.Grade.includes('/'),
    hasSUB: pellet.Grade.includes('SUB'),
    hasLS: pellet.Grade.includes('-LS'),
    hasSP: pellet.Grade.includes('-SP'),
    hasRC: pellet.Grade.includes('-RC'),
    isOffGrade: pellet.Grade.includes('OFF GRADE')
  }));

  console.log('📊 Grade Analysis:');
  gradeAnalysis.forEach((analysis, index) => {
    console.log(`${index + 1}. "${analysis.grade}" (${analysis.length} chars)`, analysis);
  });

  return gradeAnalysis;
}

/**
 * จัดกลุ่ม Grade ตามลักษณะและความยาว
 */
function categorizeGrades() {
  const analysis = analyzeGradeStrings();
  
  const categories = {
    // กลุ่มที่ 1: Grade สั้น (≤ 12 ตัวอักษร)
    short: {
      name: 'Short Grades',
      description: 'Grade strings ≤ 12 characters',
      defaultFontSize: 60,
      manualFontSize: null, // คุณสามารถ override ได้ที่นี่
      grades: []
    },
    
    // กลุ่มที่ 2: Grade ปานกลาง (13-15 ตัวอักษร)
    medium: {
      name: 'Medium Grades', 
      description: 'Grade strings 13-15 characters',
      defaultFontSize: 50,
      manualFontSize: null,
      grades: []
    },
    
    // กลุ่มที่ 3: Grade ยาว (≥ 16 ตัวอักษร)  
    long: {
      name: 'Long Grades',
      description: 'Grade strings ≥ 16 characters',
      defaultFontSize: 42,
      manualFontSize: null,
      grades: []
    },
    
    // กลุ่มพิเศษ: SUB Grades
    sub: {
      name: 'SUB Grades',
      description: 'Grades containing "SUB"',
      defaultFontSize: 45,
      manualFontSize: null,
      grades: []
    },
    
    // กลุ่มพิเศษ: OFF GRADE
    offGrade: {
      name: 'OFF Grade',
      description: 'Off-specification grades',
      defaultFontSize: 38,
      manualFontSize: null,
      grades: []
    }
  };

  // จัดกลุ่ม Grade
  analysis.forEach(item => {
    // ตรวจสอบกลุ่มพิเศษก่อน
    if (item.isOffGrade) {
      categories.offGrade.grades.push(item);
    } else if (item.hasSUB) {
      categories.sub.grades.push(item);
    } else {
      // จัดกลุ่มตามความยาว
      if (item.length <= 12) {
        categories.short.grades.push(item);
      } else if (item.length <= 15) {
        categories.medium.grades.push(item);
      } else {
        categories.long.grades.push(item);
      }
    }
  });

  return categories;
}

/**
 * แสดงผล Grade Categories พร้อมสถิติ
 */
function displayGradeCategories() {
  const categories = categorizeGrades();
  
  console.log('\n🎯 Grade Categories Summary:');
  console.log('=====================================');
  
  Object.entries(categories).forEach(([key, category]) => {
    if (category.grades.length > 0) {
      console.log(`\n📁 ${category.name} (${category.grades.length} grades)`);
      console.log(`   Description: ${category.description}`);
      console.log(`   Default Font Size: ${category.defaultFontSize}px`);
      console.log(`   Manual Override: ${category.manualFontSize || 'None'}`);
      console.log('   Grades:');
      
      category.grades.forEach((grade, index) => {
        console.log(`     ${index + 1}. "${grade.grade}" (${grade.length} chars)`);
      });
    }
  });
  
  return categories;
}

/**
 * ฟังก์ชันสำหรับ manual override font size
 */
function setManualFontSize(categoryName, fontSize) {
  const categories = categorizeGrades();
  
  if (categories[categoryName]) {
    categories[categoryName].manualFontSize = fontSize;
    console.log(`✅ Set manual font size for "${categories[categoryName].name}": ${fontSize}px`);
    return categories;
  } else {
    console.error(`❌ Category "${categoryName}" not found`);
    return null;
  }
}

/**
 * หา font size สำหรับ Grade เฉพาะ
 */
function getFontSizeForGrade(grade) {
  const categories = categorizeGrades();
  
  // ค้นหาว่า Grade นี้อยู่ในกลุ่มไหน
  for (const [categoryKey, category] of Object.entries(categories)) {
    const foundGrade = category.grades.find(g => g.grade === grade);
    if (foundGrade) {
      const fontSize = category.manualFontSize || category.defaultFontSize;
      console.log(`🎯 Grade "${grade}" → Category: ${category.name} → Font Size: ${fontSize}px`);
      return {
        category: category.name,
        fontSize: fontSize,
        isManualOverride: category.manualFontSize !== null
      };
    }
  }
  
  // ถ้าไม่เจอใช้ default
  console.warn(`⚠️ Grade "${grade}" not found in any category, using default 50px`);
  return {
    category: 'Unknown',
    fontSize: 50,
    isManualOverride: false
  };
}

// Export functions
export {
  analyzeGradeStrings,
  categorizeGrades, 
  displayGradeCategories,
  setManualFontSize,
  getFontSizeForGrade
};

// Auto-run analysis เมื่อ import
if (typeof window !== 'undefined') {
  // ถ้าอยู่ใน browser environment
  window.gradeAnalysis = {
    analyze: analyzeGradeStrings,
    categorize: categorizeGrades,
    display: displayGradeCategories,
    setManualSize: setManualFontSize,
    getFontSize: getFontSizeForGrade
  };
  
  console.log('🚀 Grade Analysis System loaded!');
  console.log('💡 Available functions: gradeAnalysis.analyze(), gradeAnalysis.display(), etc.');
}