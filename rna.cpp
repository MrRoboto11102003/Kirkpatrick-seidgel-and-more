#include <bits/stdc++.h>


using namespace std;

string dp_to_dot_bracket(const vector<vector<int>>& dp_output) {
    int n = dp_output.size();
    string dot_bracket(n, '.');
    vector<int> stack;

    function<void(int, int)> traceback = [&](int i, int j) {
        if (i >= j) return;
        if (dp_output[i][j] == dp_output[i+1][j])
            traceback(i+1, j);
        else if (dp_output[i][j] == dp_output[i][j-1])
            traceback(i, j-1);
        else if (dp_output[i][j] == dp_output[i+1][j-1] + 1) {
            dot_bracket[i] = '(';
            dot_bracket[j] = ')';
            traceback(i+1, j-1);
        } else {
            for (int k = i+1; k < j; ++k) {
                if (dp_output[i][j] == dp_output[i][k] + dp_output[k+1][j]) {
                    traceback(i, k);
                    traceback(k+1, j);
                    break;
                }
            }
        }
    };

    traceback(0, n-1);
    return dot_bracket;
}

void visual(string s,string s2)
{

    string filePath = "temp.txt";
    ofstream outFile(filePath);

    if (!outFile.is_open()) {
        cerr << "Error opening file for writing: " << filePath << std::endl;
    }

    // Write the string to the file
    outFile << s << std::endl;
    outFile << s2 << std::endl;
    outFile.close();

    // Run the Python script
    string pythonCommand = "python vis.py";
    int result = system(pythonCommand.c_str());

    if (result == 0) {
        cerr << "" << endl;
    } else {
        cerr << "Error executing Python script." << endl;

  }
}


int main() {
    string rna;
    
    cout << "Enter a rna: ";
    cin >> rna;
    
    int n= rna.length();
    vector<vector<int>> opt(n, vector<int>(n, 0));
    int j;int max=-1000000,x=0;
    for(int k =5;k<n;k++)
    {
        for(int i =0;i<n-k;i++)
        {
            j=i+k;
            for(int t= i;t<j-4;t++)
            {
                if(rna[t]=='A'&&rna[j]=='U'||rna[t]=='U'&&rna[j]=='A'||rna[t]=='C'&&rna[j]=='G'||rna[t]=='G'&&rna[j]=='C')
                {
                if(t-1>=0)
                x=1+opt[i][t-1]+opt[t+1][j-1];
                else
                x=1+opt[t+1][j-1];
                if(x>max)max=x;
                }
            }
            if(opt[i][j-1]>max)
            {
                max=opt[i][j-1];
            }
            opt[i][j]=max;
            max=-100000000;
        }
    }

    string db = dp_to_dot_bracket(opt);

    cout<<opt[0][n-1]<<"answer"<<endl;
    cout<<db<<endl;
    cout<<endl;
    visual(db,rna);
    return 0;
}