import React, { useState } from 'react';
import { X, Wallet, Copy, CheckCircle, User, Mail, Phone, MapPin } from 'lucide-react';

interface WalletGenerationModalProps {
  isOpen: boolean;
  onClose: () => void;
  userEmail: string;
}

interface WalletInfo {
  address: string;
  privateKey: string;
  publicKey: string;
}

const WalletGenerationModal: React.FC<WalletGenerationModalProps> = ({ 
  isOpen, 
  onClose, 
  userEmail 
}) => {
  const [step, setStep] = useState<'form' | 'wallet'>('form');
  const [isLoading, setIsLoading] = useState(false);
  const [walletInfo, setWalletInfo] = useState<WalletInfo | null>(null);
  const [copiedField, setCopiedField] = useState<string | null>(null);
  
  const [formData, setFormData] = useState({
    fullName: '',
    phoneNumber: '',
    address: '',
    idNumber: '',
    dateOfBirth: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const generateWallet = async () => {
    setIsLoading(true);
    
    try {
      // Replace with your API call to generate wallet
      // const response = await api.generateWallet({ ...formData, email: userEmail });
      
      // Mock wallet generation - replace with real API
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const mockWallet: WalletInfo = {
        address: 'TQn9Y2khEsLJW1ChVWFMSMeRDow5KcbLSE',
        privateKey: 'L1aW4aubDFB7yfras2S1mN3bqg9nwySY8nkoLove7Mawd1ENdnVr',
        publicKey: '04a34b99f22c790c4e36b2b3c2c35a36db06226e41c692fc82b8b56ac1c540c5bd'
      };
      
      setWalletInfo(mockWallet);
      setStep('wallet');
    } catch (error) {
      console.error('Wallet generation failed:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const copyToClipboard = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-gray-900 border border-gray-700 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-700">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-green-500 to-teal-500 flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">Registration Successful!</h2>
              <p className="text-gray-400 text-sm">Complete your profile to get your USDT wallet</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-gray-300 transition-colors duration-200"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {step === 'form' && (
          <div className="p-6">
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-white mb-2">Complete Your Profile</h3>
              <p className="text-gray-400 text-sm">
                Please provide additional information to generate your secure USDT wallet address.
              </p>
            </div>

            <form onSubmit={(e) => { e.preventDefault(); generateWallet(); }} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleInputChange}
                      className="w-full pl-12 pr-4 py-3 bg-gray-800/50 border border-gray-600/50 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/50"
                      placeholder="Enter your full name"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Phone Number</label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                      type="tel"
                      name="phoneNumber"
                      value={formData.phoneNumber}
                      onChange={handleInputChange}
                      className="w-full pl-12 pr-4 py-3 bg-gray-800/50 border border-gray-600/50 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/50"
                      placeholder="Enter your phone number"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">ID Number</label>
                  <input
                    type="text"
                    name="idNumber"
                    value={formData.idNumber}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-gray-800/50 border border-gray-600/50 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/50"
                    placeholder="Enter your ID number"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Date of Birth</label>
                  <input
                    type="date"
                    name="dateOfBirth"
                    value={formData.dateOfBirth}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-gray-800/50 border border-gray-600/50 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/50"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Address</label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-3 text-gray-400 w-5 h-5" />
                  <textarea
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    rows={3}
                    className="w-full pl-12 pr-4 py-3 bg-gray-800/50 border border-gray-600/50 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/50 resize-none"
                    placeholder="Enter your full address"
                    required
                  />
                </div>
              </div>

              <div className="bg-blue-500/10 border border-blue-500/30 rounded-xl p-4">
                <p className="text-blue-400 text-sm">
                  <strong>Email:</strong> {userEmail}
                </p>
                <p className="text-gray-400 text-xs mt-1">
                  This information is required for KYC compliance and wallet security.
                </p>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3 bg-gradient-to-r from-green-500 to-teal-500 hover:from-green-600 hover:to-teal-600 text-white font-semibold rounded-xl transition-all duration-200 transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? 'Generating Wallet...' : 'Generate USDT Wallet'}
              </button>
            </form>
          </div>
        )}

        {step === 'wallet' && walletInfo && (
          <div className="p-6">
            <div className="text-center mb-6">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-green-500 to-teal-500 flex items-center justify-center mx-auto mb-4">
                <Wallet className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Wallet Generated Successfully!</h3>
              <p className="text-gray-400">Your USDT wallet has been created. Please save this information securely.</p>
            </div>

            <div className="space-y-4">
              <div className="bg-gray-800/30 rounded-xl p-4">
                <div className="flex items-center justify-between mb-2">
                  <label className="text-sm font-medium text-gray-300">Wallet Address</label>
                  <button
                    onClick={() => copyToClipboard(walletInfo.address, 'address')}
                    className="flex items-center gap-1 px-2 py-1 text-xs text-gray-400 hover:text-gray-300 transition-colors duration-200"
                  >
                    {copiedField === 'address' ? <CheckCircle className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                    {copiedField === 'address' ? 'Copied!' : 'Copy'}
                  </button>
                </div>
                <code className="block text-cyan-400 bg-gray-900/50 p-3 rounded-lg text-sm break-all">
                  {walletInfo.address}
                </code>
              </div>

              <div className="bg-gray-800/30 rounded-xl p-4">
                <div className="flex items-center justify-between mb-2">
                  <label className="text-sm font-medium text-gray-300">Private Key</label>
                  <button
                    onClick={() => copyToClipboard(walletInfo.privateKey, 'privateKey')}
                    className="flex items-center gap-1 px-2 py-1 text-xs text-gray-400 hover:text-gray-300 transition-colors duration-200"
                  >
                    {copiedField === 'privateKey' ? <CheckCircle className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                    {copiedField === 'privateKey' ? 'Copied!' : 'Copy'}
                  </button>
                </div>
                <code className="block text-red-400 bg-gray-900/50 p-3 rounded-lg text-sm break-all">
                  {walletInfo.privateKey}
                </code>
              </div>

              <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-4">
                <h4 className="text-red-400 font-semibold mb-2">⚠️ Important Security Notice</h4>
                <ul className="text-gray-300 text-sm space-y-1">
                  <li>• Never share your private key with anyone</li>
                  <li>• Store your private key in a secure location</li>
                  <li>• Loss of private key means loss of access to your wallet</li>
                  <li>• We cannot recover your private key if lost</li>
                </ul>
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <button
                onClick={onClose}
                className="flex-1 py-3 bg-gray-800/50 border border-gray-600/50 text-white rounded-xl hover:bg-gray-700/50 transition-colors duration-200"
              >
                I've Saved This Information
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default WalletGenerationModal;