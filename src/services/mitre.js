import axios from 'axios'

const MITRE_API_BASE = 'https://cti-taxii.mitre.org/stix/collections'

export const fetchMitreData = async () => {
  try {
    return {
      'Initial Access': ['T1566.001', 'T1190', 'T1133', 'T1078'],
      'Execution': ['T1059.001', 'T1203', 'T1053', 'T1047'],
      'Persistence': ['T1547.001', 'T1136', 'T1543', 'T1505'],
      'Privilege Escalation': ['T1548.002', 'T1055', 'T1134', 'T1068'],
      'Defense Evasion': ['T1562.001', 'T1070', 'T1027', 'T1036'],
      'Credential Access': ['T1110', 'T1555', 'T1003', 'T1558'],
      'Discovery': ['T1083', 'T1018', 'T1057', 'T1082'],
      'Lateral Movement': ['T1021.001', 'T1550', 'T1563', 'T1080'],
      'Collection': ['T1560', 'T1005', 'T1113', 'T1039'],
      'Command and Control': ['T1071.001', 'T1573', 'T1095', 'T1105'],
      'Exfiltration': ['T1041', 'T1020', 'T1048', 'T1567'],
      'Impact': ['T1486', 'T1490', 'T1485', 'T1529']
    }
  } catch (error) {
    console.error('MITRE verisi alınamadı:', error)
    throw error
  }
}

export default fetchMitreData